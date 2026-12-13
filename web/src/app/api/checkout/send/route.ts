import { sendOrderConfirmation } from '@/server/services/email.service';

export async function POST(request: Request) {
  try {
    const { type, orderId } = await request.json();

    if (type !== 'confirmation') {
      return Response.json(
        { error: 'only confirmation email can be sent' },
        { status: 400 },
      );
    }

    const id = Number(orderId);
    if (!Number.isInteger(id) || id <= 0) {
      return Response.json(
        { error: 'order ID must be a number' },
        { status: 400 },
      );
    }

    const sentTo = await sendOrderConfirmation(id);
    if (!sentTo) {
      return Response.json({ error: `order ${id} not found` }, { status: 404 });
    }
    return Response.json({ message: `Sent order #${id} confirmation` });
  } catch (error) {
    console.error('checkout email failed', error);
    return Response.json({ error: 'Email failed' }, { status: 500 });
  }
}
