import { getAllWarehouse } from '@/server/services/inventory.service';

export async function GET() {
  try {
    const parts = await getAllWarehouse();
<<<<<<< HEAD
    const csv = 'Part number, description, ';
=======

    let csv = 'part number, description, available quantity, unit price \n';
    for (const part of parts) {
      const description = '"' + part.description + '"';
      const unitPrice = Number(part.price).toFixed(2);

      csv +=
        part.number +
        ',' +
        description +
        ',' +
        part.quantity +
        ',' +
        unitPrice +
        '\n';
    }
    // console.log('parttss========', JSON.stringify(parts, null, 2));
>>>>>>> c637f54b (csv export feature works)
    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="inventory.csv" ',
      },
    });
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 500 });
  }
}
