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

//get all legacy parts
export async function getAllParts(): Promise<LegacyPart[]> {
  const parts = (await getLegacy<LegacyPart[]>('get_all_parts.php')) ?? [];
  return parts.sort((a, b) => a.number - b.number);
}

//get part by number
export async function getPartByNumber(number: number) {
  return getLegacy<LegacyPart>(`get_part_by_number.php?number=${number}`);
}

//getmultiple parts
export async function getMultipleParts(
  numbers: number[],
): Promise<LegacyPart[]> {
  if (numbers.length === 0) {
    return [];
  }
  const partsList = numbers.join(',');
  return (
    (await getLegacy<LegacyPart[]>(
      `get_multiple_parts.php?numbers=${partsList}`,
    )) ?? []
  );
}
