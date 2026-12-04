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
  console.log('im legacyapi', path);
  const res = await fetch(`${LEGACY_API}/${path}`, {
    signal: AbortSignal.timeout(TIMEOUT),
  });
  console.log('legacyapi status', res.status);

  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`legacy api connection issue : ${res.status}`);
  }
  return res.json();
}

async function getBackupParts(): Promise<LegacyPart[]> {
  console.log('getting all parts from backup');
  const { data, error } = await supabaseAdmin
    .from('parts')
    .select('number, description, price, weight, pictureURL')
    .order('number');

  if (error) {
    console.log('backup error:', error.message);
    throw new Error(`backup db connection failed: ${error.message}`);
  }
  console.log('im backupparts', data.length);
  return fixParts(data);
}

async function getBackupPartsByNumbers(
  numbers: number[],
): Promise<LegacyPart[]> {
  console.log('getting backup parts for:', numbers);
  const { data, error } = await supabaseAdmin
    .from('parts')
    .select('number, description, price, weight, pictureURL')
    .in('number', numbers);

  if (error) {
    console.log('backup error:', error.message);
    throw new Error(`backup db connection failed: ${error.message}`);
  }
  console.log('i ambackup parts:', data.length);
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
  console.log('i amfixed parts :', parts.length);
  return parts;
}

export async function getAllParts(): Promise<LegacyPart[]> {
  try {
    const parts = (await getLegacy<LegacyPart[]>('get_all_parts.php')) ?? [];
    console.log('legacy parts isfound:', parts.length);
    return parts.sort((a, b) => a.number - b.number);
  } catch (error) {
    console.log('legacy api down, now using backup', error);
    return getBackupParts();
  }
}

export async function getPartByNumber(number: number) {
  console.log('impartby number', number);
  try {
    return await getLegacy<LegacyPart>(
      `get_part_by_number.php?number=${number}`,
    );
  } catch (error) {
    console.log('legacy api down, using backup', error);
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
  console.log('imgetmultipleparts', numbers);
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
    console.log('legacy api issue endpoint; now using backup', error);
    return getBackupPartsByNumbers(numbers);
  }
}
