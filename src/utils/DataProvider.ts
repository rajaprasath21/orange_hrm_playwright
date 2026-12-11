import { ExcelReader } from './DataProvider';

const FILE_PATH = './test-data/TestData.xlsx';

export class DataProvider {

    static validLoginData() {
        return ExcelReader.getSheetData(FILE_PATH, 'validLoginData');
    }

    static invalidLoginData() {
        return ExcelReader.getSheetData(FILE_PATH, 'inValidLoginData');
    }

    static emplVerification() {
        return ExcelReader.getSheetData(FILE_PATH, 'emplVerification');
    }
}