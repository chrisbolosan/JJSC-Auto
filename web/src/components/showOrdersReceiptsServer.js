'use server';
import { getOrderById } from '@/server/services/orderDetails.service';

export async function getOrderDetails(orderID) {
  const order = await getOrderById(Number(orderID));
  return order;
}
