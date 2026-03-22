import { logger } from "./logger";

const PROXY_URL = "https://nmc-verify-proxy-production.up.railway.app";
const MAX_RETRIES = 2;
const RETRY_DELAY_MS = 1500;
const TIMEOUT_MS = 10000;

export interface NMCRecord {
  year: number;
  registrationNumber: string;
  stateCouncil: string;
  name: string;
  fatherName: string;
}

export type NMCFetchResult =
  | { status: "found"; raw: { recordsFiltered: number; data: any[][] } }
  | { status: "not_found" }
  | { status: "unreachable" };

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchNMCDataOnce(registrationNumber: string): Promise<NMCFetchResult> {
  const url = `${PROXY_URL}/api/nmc-verify?regNo=${encodeURIComponent(registrationNumber)}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });

  if (!response.ok) {
    logger.warn({ status: response.status }, "NMC proxy returned non-200");
    return { status: "unreachable" };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json: any = await response.json();

  // Proxy itself failed to reach NMC server
  if (json?.error) {
    logger.warn({ error: json.error }, "NMC proxy reported upstream error");
    return { status: "unreachable" };
  }

  if (!json?.data || !Array.isArray(json.data) || json.recordsFiltered === 0) {
    return { status: "not_found" };
  }

  return { status: "found", raw: json as { recordsFiltered: number; data: any[][] } };
}

async function fetchNMCData(registrationNumber: string): Promise<NMCFetchResult> {
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const result = await fetchNMCDataOnce(registrationNumber);
      if (result.status !== "unreachable") return result;

      if (attempt < MAX_RETRIES) {
        logger.info({ attempt, registrationNumber }, "NMC unreachable — retrying");
        await sleep(RETRY_DELAY_MS);
      }
    } catch (err) {
      logger.error({ err, attempt }, "NMC proxy fetch failed");
      if (attempt < MAX_RETRIES) await sleep(RETRY_DELAY_MS);
    }
  }

  logger.error({ registrationNumber }, "NMC proxy unreachable after all retries");
  return { status: "unreachable" };
}

export async function lookupNMC(
  registrationNumber: string
): Promise<{ record: NMCRecord | null; unreachable: boolean }> {
  const result = await fetchNMCData(registrationNumber);

  if (result.status === "unreachable") return { record: null, unreachable: true };
  if (result.status === "not_found") return { record: null, unreachable: false };

  const row = result.raw.data[0];
  return {
    unreachable: false,
    record: {
      year: parseInt(row[1]?.toString() || "0"),
      registrationNumber: row[2]?.toString() || registrationNumber,
      stateCouncil: row[3]?.toString() || "",
      name: row[4]?.toString() || "",
      fatherName: row[5]?.toString() || "",
    },
  };
}

export async function verifyWithNMC(
  registrationNumber: string,
  year: string,
  stateCouncil: string,
  fatherName: string,
): Promise<{ verified: boolean; unreachable: boolean; record?: NMCRecord }> {
  try {
    const { record, unreachable } = await lookupNMC(registrationNumber);
    if (unreachable) return { verified: false, unreachable: true };
    if (!record) return { verified: false, unreachable: false };

    const yearMatch = record.year.toString() === year.toString();
    const stateCouncilMatch =
      record.stateCouncil.toLowerCase().includes(stateCouncil.toLowerCase()) ||
      stateCouncil.toLowerCase().includes(record.stateCouncil.toLowerCase());
    const fatherNameMatch =
      record.fatherName.toLowerCase().includes(fatherName.toLowerCase().trim()) ||
      fatherName.toLowerCase().includes(record.fatherName.toLowerCase().trim());

    const verified = yearMatch && stateCouncilMatch && fatherNameMatch;
    return { verified, unreachable: false, record };
  } catch (err) {
    logger.error({ err }, "NMC verification failed");
    return { verified: false, unreachable: true };
  }
}
