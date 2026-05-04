import fs from 'fs';
import path from 'path';
import xlsx from 'xlsx';

export function loadJSON(relativePath) {
  const fullPath = path.resolve(process.cwd(), relativePath);
  const content = fs.readFileSync(fullPath, 'utf8');
  return JSON.parse(content);
}

export function loadExcel(relativePath, sheetName = 'Sheet1') {
  const fullPath = path.resolve(process.cwd(), relativePath);
  const workbook = xlsx.readFile(fullPath);
  const sheet = workbook.Sheets[sheetName] || workbook.Sheets[workbook.SheetNames[0]];
  return xlsx.utils.sheet_to_json(sheet, { defval: '' });
}

export function loadData(relativePath, sheetName) {
  const extension = path.extname(relativePath).toLowerCase();
  if (extension === '.json') {
    return loadJSON(relativePath);
  }
  if (extension === '.xlsx' || extension === '.xls') {
    return loadExcel(relativePath, sheetName);
  }
  throw new Error(`Unsupported test data format: ${extension}`);
}
