'use client';
import { clearCart, getFullCart, getItem } from '@/app/api/utils/localStorage';
import {
  saveCustomer,
  saveFinalOrder,
  saveOrder,
  saveOrderItem,
  saveWeight,
  setTotWeight,
} from '@/components/customersServer';
import { setItem } from '@/app/api/utils/localStorage';

type EmailType = 'confirmation' | 'shipped';

export default function cardAuth(e: React.SubmitEvent<HTMLFormElement>) {
  async function sendMail(type: EmailType, oID: string, customerInbox: string) {
    const orderId = oID;
    const res = await fetch('/api/checkout/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, orderId, customerInbox }),
    });

    const data = await res.json();
    return data;
  }

  e.preventDefault();

  const fullCart = getFullCart();
  const form = e.currentTarget;
  const formData = new FormData(form);
  const nameName = formData.get('name') as string;
  const email = formData.get('email') as string;
  const address = formData.get('address') as string;
  const city = formData.get('city') as string;
  const state = formData.get('state') as string;
  const zip = formData.get('zip') as string;
  let addressBool = false;

  if (nameName.length > 0 && email.length > 0) {
    if (address.length > 0 && city.length > 0 && state.length > 0) {
      if (!isNaN(parseInt(zip)) && zip.length == 5) {
        addressBool = true;
      }
    }
  }

  const name = formData.get('cardName') as string;
  const cardNum = formData.get('cardNum') as string;
  const cvv = formData.get('cvv') as string;
  const dat = formData.get('dat') as string;

  const month = dat.substring(0, 2);
  const year = dat.substring(3, 5);

  let nameBool = false;
  let cardNumBool = false;
  let cvvBool = false;
  let dateBool = false;

  const curDate = new Date();
  const m = curDate.getMonth();
  const y = curDate.getFullYear();
  const d = curDate.getDate();

  const checkDate = Date.parse(`${month}/${d}/${year}`);
  const toDate = Date.parse(`${m}/${d}/${y}`);

  const authNum = Math.floor(Math.random() * 1000000);

  if (checkDate >= toDate) {
    dateBool = true;
  } else {
    alert('Expired date');
  }

  if (name.length > 0) {
    nameBool = true;
  }
  if (!isNaN(parseInt(cardNum)) && cardNum.length == 16) {
    cardNumBool = true;
  }
  if (!isNaN(parseInt(cvv)) && cvv.length == 3) {
    cvvBool = true;
  }

  if (nameBool && cardNumBool && cvvBool && dateBool && addressBool) {
    let totalWeight = 0;

    //cardNum.substring(cardNum.length-4)
    saveCustomer(city, email, nameName, address, zip).then((num) => {
      saveOrder(num, 0, 0, 0, 0, String(authNum)).then((orderId) => {
        for (const [el, c] of fullCart.entries()) {
          saveOrderItem(orderId, c, Number(getItem(String(c))));
          saveWeight(c, Number(getItem(String(c)))).then((w) => {
            totalWeight += w;
            setTotWeight(orderId, totalWeight);
            saveFinalOrder(orderId).then(() => {
              if (el === fullCart.length - 1) {
                sendMail('confirmation', String(orderId), email).then((a) => {
                  window.location.href = '/checkout/receipt';
                });
              }
            });
          });
        }
        setItem('ORDER_ID', orderId);
        clearCart();
      });
    });
  } else {
    alert('INVALID');
  }
}
