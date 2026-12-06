import { supabaseAdmin } from './supabase';

const LEGACY_API = process.env.LEGACY_API_URL;
const TIMEOUT = 5000;

export type LegacyPart = {
  number: number;
  description: string;
  price: number;
  weight: number;
  pictureURL: string;
};

async function getLegacy<T>(path: string): Promise<T | null> {
  const res = await fetch(`${LEGACY_API}/${path}`, {
    signal: AbortSignal.timeout(TIMEOUT),
  });

  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`legacy api connection issue : ${res.status}`);
  }
  return res.json();
}

async function getBackupParts(): Promise<LegacyPart[]> {
  const { data, error } = await supabaseAdmin
    .from('parts')
    .select('number, description, price, weight, pictureURL')
    .order('number');

  if (error) {
    throw new Error(`backup db connection failed: ${error.message}`);
  }
  return fixParts(data);
}

async function getBackupPartsByNumbers(
  numbers: number[],
): Promise<LegacyPart[]> {
  const { data, error } = await supabaseAdmin
    .from('parts')
    .select('number, description, price, weight, pictureURL')
    .in('number', numbers);

  if (error) {
    throw new Error(`backup db connection failed: ${error.message}`);
  }
  return fixParts(data);
}

function fixParts(
  rows: {
    number: number;
    description: string;
    price: number;
    weight: number;
    pictureURL: string | null;
  }[],
) {
  const parts: LegacyPart[] = [];

  for (const row of rows) {
    parts.push({
      number: row.number,
      description: row.description,
      price: Number(row.price),
      weight: Number(row.weight),
      pictureURL: row.pictureURL ?? '',
    });
  }
  return parts;
}

export async function getAllParts(): Promise<LegacyPart[]> {
  try {
    const parts = (await getLegacy<LegacyPart[]>('get_all_parts.php')) ?? [];
    return parts.sort((a, b) => a.number - b.number);
  } catch (error) {
    console.log('legacy getallparts api down, now using backup', error);
    return getBackupParts();
  }
}

export async function getPartByNumber(number: number) {
  try {
    return await getLegacy<LegacyPart>(
      `get_part_by_number.php?number=${number}`,
    );
  } catch (error) {
    console.log('legacy getPartByNumber api down, using backup', error);
    const parts = await getBackupPartsByNumbers([number]);
    if (parts.length === 0) {
      return null;
    }
    return parts[0];
  }
}

export async function getMultipleParts(
  numbers: number[],
): Promise<LegacyPart[]> {
  if (numbers.length === 0) {
    return [];
  }
  try {
    const partsList = numbers.join(',');
    return (
      (await getLegacy<LegacyPart[]>(
        `get_multiple_parts.php?numbers=${partsList}`,
      )) ?? []
    );
  } catch (error) {
    console.log(
      'legacy getMultipleParts api issue endpoint; now using backup',
      error,
    );
    return getBackupPartsByNumbers(numbers);
  }
}
