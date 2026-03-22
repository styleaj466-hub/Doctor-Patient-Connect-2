import { logger } from "./logger";

export interface NMCRecord {
  year: number;
  registrationNumber: string;
  stateCouncil: string;
  name: string;
  fatherName: string;
}

export async function verifyWithNMC(registrationNumber: string, year: string, stateCouncil: string, fatherName: string): Promise<{ verified: boolean; record?: NMCRecord }> {
  try {
    const params = new URLSearchParams({
      service: "getPaginatedDoctor",
      draw: "1",
      "columns[0][data]": "0",
      "columns[0][searchable]": "true",
      "columns[0][orderable]": "true",
      "columns[0][search][value]": "",
      "columns[0][search][regex]": "false",
      "columns[1][data]": "1",
      "columns[1][searchable]": "true",
      "columns[1][orderable]": "true",
      "columns[1][search][value]": "",
      "columns[1][search][regex]": "false",
      "columns[2][data]": "2",
      "columns[2][searchable]": "true",
      "columns[2][orderable]": "true",
      "columns[2][search][value]": "",
      "columns[2][search][regex]": "false",
      "columns[3][data]": "3",
      "columns[3][searchable]": "true",
      "columns[3][orderable]": "true",
      "columns[3][search][value]": "",
      "columns[3][search][regex]": "false",
      "columns[4][data]": "4",
      "columns[4][searchable]": "true",
      "columns[4][orderable]": "true",
      "columns[4][search][value]": "",
      "columns[4][search][regex]": "false",
      "columns[5][data]": "5",
      "columns[5][searchable]": "true",
      "columns[5][orderable]": "true",
      "columns[5][search][value]": "",
      "columns[5][search][regex]": "false",
      "columns[6][data]": "6",
      "columns[6][searchable]": "true",
      "columns[6][orderable]": "true",
      "columns[6][search][value]": "",
      "columns[6][search][regex]": "false",
      "order[0][column]": "0",
      "order[0][dir]": "asc",
      start: "0",
      length: "500",
      "search[value]": "",
      "search[regex]": "false",
      name: "",
      registrationNo: registrationNumber,
      smcId: "",
      year: "",
      _: Date.now().toString(),
    });

    const url = `https://www.nmc.org.in/MCIRest/open/getPaginatedData?${params.toString()}`;
    
    const response = await fetch(url, {
      headers: {
        "Referer": "https://www.nmc.org.in/informtion-desk/indian-medical-register/",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    if (!response.ok) {
      logger.warn({ status: response.status }, "NMC API returned non-200");
      return { verified: false };
    }

    const data = await response.json() as {
      recordsFiltered: number;
      data: any[][];
      draw: string;
      recordsTotal: number;
    };

    if (!data.data || data.data.length === 0 || data.recordsFiltered === 0) {
      return { verified: false };
    }

    const record = data.data[0];
    const nmcYear = record[1]?.toString();
    const nmcRegNo = record[2]?.toString();
    const nmcStateCouncil = record[3]?.toString() || "";
    const nmcName = record[4]?.toString() || "";
    const nmcFatherName = record[5]?.toString() || "";

    const yearMatch = nmcYear === year.toString();
    const stateCouncilMatch = nmcStateCouncil.toLowerCase().includes(stateCouncil.toLowerCase()) ||
      stateCouncil.toLowerCase().includes(nmcStateCouncil.toLowerCase());
    const fatherNameMatch = nmcFatherName.toLowerCase().includes(fatherName.toLowerCase().trim()) ||
      fatherName.toLowerCase().includes(nmcFatherName.toLowerCase().trim());

    const verified = yearMatch && stateCouncilMatch && fatherNameMatch;

    return {
      verified,
      record: {
        year: parseInt(nmcYear || "0"),
        registrationNumber: nmcRegNo || registrationNumber,
        stateCouncil: nmcStateCouncil,
        name: nmcName,
        fatherName: nmcFatherName,
      },
    };
  } catch (err) {
    logger.error({ err }, "NMC verification failed");
    return { verified: false };
  }
}
