const LEGACY_API = process.env.LEGACY_API_URL;
//helper
export type LegacyPart = {
  number: number;
  description: string;
  price: number;
  weight: number;
  pictureURL: string;
};
async function getLegacy<T>(path: string): Promise<T | null> {
  const res = await fetch(`${LEGACY_API}/${path}`);

  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`legacy api connection issue: ${res.status}`);
  }
  return res.json();
}

export async function getAllParts(): Promise<LegacyPart[]> {
  const parts = (await getLegacy<LegacyPart[]>('get_all_parts.php')) ?? [];
  return parts.sort((a, b) => a.number - b.number);
}
