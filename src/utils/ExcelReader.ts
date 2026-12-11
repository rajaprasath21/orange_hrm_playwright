import * as XLSX from 'xlsx';
import { POData, POLine } from '../models/POData';

export class ExcelReader {

    static getSheetData(filePath: string, sheetName: string): Record<string, any>[] {

        const workbook = XLSX.readFile(filePath);

        const sheet = workbook.Sheets[sheetName];

        if (!sheet) {
            throw new Error(`Sheet ${sheetName} does not exist`);
        }

        return XLSX.utils.sheet_to_json(sheet);
    }

    static getPOData(filePath: string, sheetName: string): POData[] {

        const workbook = XLSX.readFile(filePath);
        const sheet = workbook.Sheets[sheetName];

        const rows: any[] = XLSX.utils.sheet_to_json(sheet, {
            defval: ''
        });

        const poList: POData[] = [];

        let currentPO: POData | null = null;

        for (const row of rows) {

            if (row["PO"]) {

                if (currentPO) {
                    poList.push(currentPO);
                }

                currentPO = {
                    po: row["PO"],
                    vendor: row["Vendor"],
                    lines: []
                };
            }

            if (currentPO) {

                currentPO.lines.push({
                    poLineNo: row["PO line#"].toString(),
                    sku: row["SKU"],
                    lot: row["Lot"],
                    qty: row["Qty"].toString()
                });
            }
        }

        if (currentPO) {
            poList.push(currentPO);
        }

        return poList;
    }
}