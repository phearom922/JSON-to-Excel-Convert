
import * as XLSX from 'xlsx';
import { SceneObject, ExcelRow } from '../types';

export const convertJsonToExcel = (data: SceneObject[], epNumber: number): void => {
  // Transform the data according to specified format
  const formattedData: ExcelRow[] = data.map((item, index) => {
    // We put the ENTIRE object as a JSON string into the "prompt" column
    return {
      ep: epNumber,
      scenes: `scenes-${String(index + 1).padStart(2, '0')}`,
      prompt: JSON.stringify(item),
      status: 'Pending',
      process: ''
    };
  });

  // Create worksheet
  const worksheet = XLSX.utils.json_to_sheet(formattedData);

  // Set column widths for better readability
  const wscols = [
    { wch: 5 },  // ep
    { wch: 15 }, // scenes
    { wch: 100 }, // prompt (large column for JSON)
    { wch: 12 }, // status
    { wch: 10 }  // process
  ];
  worksheet['!cols'] = wscols;

  // Create workbook and append worksheet
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Scenes");

  // Generate Excel file and trigger download
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  XLSX.writeFile(workbook, `scenes_export_ep${epNumber}_${timestamp}.xlsx`);
};
