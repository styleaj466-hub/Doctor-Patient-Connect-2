import { logger } from "./logger";

const PROXY_URL = "https://nmc-verify-proxy-production.up.railway.app";

export interface NMCRecord {
  year: number;
  registrationNumber: string;
  stateCouncil: string;
  name: string;
  fatherName: string;
}

async function fetchNMCData(registrationNumber: string): Promise<{ recordsFiltered: number; data: any[][] } | null> {
  try {
    const url = `${PROXY_URL}/api/nmc-verify?regNo=${encodeURIComponent(registrationNumber)}`;
    const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
    if (!response.ok) {
      logger.warn({ status: response.status }, "NMC proxy returned non-200");
      return null;
    }
    return await response.json();
  } catch (err) {
    logger.error({ err }, "NMC proxy fetch failed");
    return null;
  }
}

export async function lookupNMC(registrationNumber: string): Promise<NMCRecord | null> {
  const data = await fetchNMCData(registrationNumber);
  if (!data || !data.data || data.data.length === 0 || data.recordsFiltered === 0) return null;
  const record = data.data[0];
  return {
    year: parseInt(record[1]?.toString() || "0"),
    registrationNumber: record[2]?.toString() || registrationNumber,
    stateCouncil: record[3]?.toString() || "",
    name: record[4]?.toString() || "",
    fatherName: record[5]?.toString() || "",
  };
}

export async function verifyWithNMC(
  registrationNumber: string,
  year: string,
  stateCouncil: string,
  fatherName: string,
): Promise<{ verified: boolean; record?: NMCRecord }> {
  try {
    const record = await lookupNMC(registrationNumber);
    if (!record) return { verified: false };

    const yearMatch = record.year.toString() === year.toString();
    const stateCouncilMatch =
      record.stateCouncil.toLowerCase().includes(stateCouncil.toLowerCase()) ||
      stateCouncil.toLowerCase().includes(record.stateCouncil.toLowerCase());
    const fatherNameMatch =
      record.fatherName.toLowerCase().includes(fatherName.toLowerCase().trim()) ||
      fatherName.toLowerCase().includes(record.fatherName.toLowerCase().trim());

    const verified = yearMatch && stateCouncilMatch && fatherNameMatch;
    return { verified, record };
  } catch (err) {
    logger.error({ err }, "NMC verification failed");
    return { verified: false };
  }
}
