import { getAllWarehouse } from '@/server/services/inventory.service';

export async function GET() {
  try {
    const parts = await getAllWarehouse();
    const csv = 'Part number, description, ';
    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="inventory_csv" ',
      },
    });
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 500 });
  }
}
