'use server';
import { addCustomer } from '@/server/services/customer.service';
import {
  addOrder,
  addOrderItem,
  finalizeOrder,
  getShipBrack,
  getWeight,
  indivPart,
  setOrderShipping,
  setSubtotal,
  setTotalWeight,
} from '@/server/services/order.service';

import { getAllBrackets } from '@/server/services/admin.service';
import { getMultipleParts } from '@/server/db/legacy';

export async function saveCustomer(
  city: string,
  email: string,
  name: string,
  street: string,
  zip: string,
) {
  const customer = await addCustomer(city, email, name, street, zip);
  if (!customer) {
    throw new Error('customer not saved');
  }

  return Number(customer.id);
}

export async function saveOrder(
  custId: number,
  sub: number,
  weight: number,
  ship: number,
  total: number,
  auth: string,
) {
  const order = await addOrder(custId, sub, weight, ship, total, auth);
  if (!order) {
    throw new Error('order not saved');
  }
  return Number(order.id);
}

export async function saveOrderItem(order: number, part: number, qty: number) {
  await addOrderItem(order, part, qty);
}

export async function showIndiv(partNum: number) {
  const singlePart = await indivPart(partNum);
  return singlePart;
}

export async function showGroupIndiv(partNumArr: number[]) {
  const numbers = partNumArr.map(Number);
  return getMultipleParts(numbers);
}

export async function saveWeight(partNum: number, qty: number) {
  const weight = await getWeight(partNum, qty);
  return Number(weight);
}

export async function getBrack(weight: number) {
  const ship = await getShipBrack(weight);
  return Number(ship);
}

export async function getCompareBrackets() {
  return getAllBrackets();
}

export async function setTotWeight(orderId: number, weight: number) {
  await setTotalWeight(orderId, weight);
  const ship = await getBrack(weight);
  await setOrderShipping(orderId, ship);
}

export async function saveSubTotal(orderNum: number) {
  return setSubtotal(orderNum);
}

export async function saveFinalOrder(orderNum: number) {
  const sub = await saveSubTotal(orderNum);
  await finalizeOrder(orderNum, sub);
}
