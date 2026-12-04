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

export async function saveCustomer(city, email, name, street, zip) {
  const customer = await addCustomer(city, email, name, street, zip);
  return Number(customer.id);
}

export async function saveOrder(custId, sub, weight, ship, total, auth) {
  const order = await addOrder(custId, sub, weight, ship, total, auth);
  return Number(order.id);
}

export async function saveOrderItem(order, part, qty) {
  await addOrderItem(order, part, qty);
}

export async function showIndiv(partNum) {
  const singlePart = await indivPart(partNum);
  return singlePart;
}

export async function showGroupIndiv(partNumArr) {
  const numbers = partNumArr.map(Number);
  return getMultipleParts(numbers);
}

export async function saveWeight(partNum, qty) {
  const weight = await getWeight(partNum, qty);
  return Number(weight);
}

export async function getBrack(weight) {
  const ship = await getShipBrack(weight);
  return Number(ship);
}

export async function getCompareBrackets() {
  return getAllBrackets();
}

export async function setTotWeight(orderId, weight) {
  await setTotalWeight(orderId, weight);
  const ship = await getBrack(weight);
  await setOrderShipping(orderId, ship);
}

export async function saveSubTotal(orderNum) {
  return setSubtotal(orderNum);
}

export async function saveFinalOrder(orderNum) {
  const sub = await saveSubTotal(orderNum);
  await finalizeOrder(orderNum, sub);
}
