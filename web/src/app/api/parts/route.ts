import { getMultipleParts } from '@/server/db/legacy';

//api/parts?numbers=1,2,3,8,140,6,140
export async function GET(req: Request) {
  const sequence = new URL(req.url).searchParams.get('numbers') ?? '';
  const numbers = sequence.split(',').map(Number);

  return Response.json(await getMultipleParts(numbers));
}
