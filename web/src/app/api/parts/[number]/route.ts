import { getPartByNumber } from '@/server/db/legacy';

//api/parts/7
//nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes
export async function GET(
  request: Request,
  { params }: { params: Promise<{ number: string }> },
) {
  const { number } = await params;
  const part = await getPartByNumber(Number(number));

  return Response.json(part);
}
