import * as XLSX from 'xlsx-js-style';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { AppSettings, CalculatedSummary, TransactionEntry } from '../types';
import { formatCurrencyValue, formatDisplayDate } from './calculations';

/**
 * Ekspor Excel (.xlsx) dengan layout, warna pastel hijau Debit & merah muda Credit,
 * baris TOTAL, Sisa Saldo Sebelum bagi hasil, Upah pengurus (highlight kuning),
 * dan Sisa Saldo homestay sebenarnya (plus kotak oranye SAR) persis seperti spreadsheet referensi.
 */
export function exportToExcelSpreadsheet(
  entries: TransactionEntry[],
  summary: CalculatedSummary,
  settings: AppSettings
) {
  const wb = XLSX.utils.book_new();

  const borderThin = {
    top: { style: 'thin', color: { rgb: '94A3B8' } },
    bottom: { style: 'thin', color: { rgb: '94A3B8' } },
    left: { style: 'thin', color: { rgb: '94A3B8' } },
    right: { style: 'thin', color: { rgb: '94A3B8' } }
  };

  const borderDoubleBottom = {
    top: { style: 'thin', color: { rgb: '475569' } },
    bottom: { style: 'double', color: { rgb: '0F172A' } },
    left: { style: 'thin', color: { rgb: '475569' } },
    right: { style: 'thin', color: { rgb: '475569' } }
  };

  const styleHeaderNeutral = {
    font: { bold: true, sz: 11, color: { rgb: '1E293B' } },
    fill: { fgColor: { rgb: 'F1F5F9' } },
    alignment: { horizontal: 'center', vertical: 'center' },
    border: borderThin
  };

  const styleHeaderDebit = {
    font: { bold: true, sz: 11, color: { rgb: '14532D' } },
    fill: { fgColor: { rgb: 'D1E7DD' } },
    alignment: { horizontal: 'center', vertical: 'center' },
    border: borderThin
  };

  const styleHeaderCredit = {
    font: { bold: true, sz: 11, color: { rgb: '881337' } },
    fill: { fgColor: { rgb: 'F8D7DA' } },
    alignment: { horizontal: 'center', vertical: 'center' },
    border: borderThin
  };

  const styleCellCenter = {
    font: { sz: 10, color: { rgb: '0F172A' } },
    alignment: { horizontal: 'center', vertical: 'center' },
    border: borderThin
  };

  const styleCellLeft = {
    font: { sz: 10, color: { rgb: '0F172A' } },
    alignment: { horizontal: 'left', vertical: 'center' },
    border: borderThin
  };

  const styleCellRight = {
    font: { sz: 10, color: { rgb: '0F172A' } },
    alignment: { horizontal: 'right', vertical: 'center' },
    border: borderThin
  };

  const styleTotalRow = {
    font: { bold: true, sz: 10, color: { rgb: '0F172A' } },
    fill: { fgColor: { rgb: 'F8FAFC' } },
    alignment: { horizontal: 'right', vertical: 'center' },
    border: borderDoubleBottom
  };

  const styleYellowHighlight = {
    font: { bold: true, sz: 10, color: { rgb: '0F172A' } },
    fill: { fgColor: { rgb: 'FEF08A' } },
    alignment: { horizontal: 'right', vertical: 'center' },
    border: borderThin
  };

  const styleFinalBlue = {
    font: { bold: true, sz: 11, color: { rgb: '0F172A' } },
    fill: { fgColor: { rgb: 'DBEAFE' } },
    alignment: { horizontal: 'center', vertical: 'center' },
    border: borderThin
  };

  const styleSarOrange = {
    font: { bold: true, sz: 10, color: { rgb: 'FFFFFF' } },
    fill: { fgColor: { rgb: 'EA580C' } },
    alignment: { horizontal: 'center', vertical: 'center' },
    border: borderThin
  };

  const rows: any[][] = [];

  // Title banner
  rows.push([
    {
      v: `${settings.appName.toUpperCase()} — ${settings.homestaySubtitle.toUpperCase()}`,
      s: {
        font: { bold: true, sz: 13, color: { rgb: '0F172A' } },
        alignment: { horizontal: 'left', vertical: 'center' }
      }
    },
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    ''
  ]);

  rows.push([
    {
      v: `Periode: ${settings.periodLabel} | Dicetak: ${new Date().toLocaleDateString('id-ID')} | Dibuat oleh by MASIKI`,
      s: {
        font: { italic: true, sz: 9, color: { rgb: '475569' } },
        alignment: { horizontal: 'left', vertical: 'center' }
      }
    },
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    ''
  ]);

  rows.push(['', '', '', '', '', '', '', '', '']);

  // Row 3 (index 3): Header Group
  rows.push([
    { v: 'No', s: styleHeaderNeutral },
    { v: 'Tanggal', s: styleHeaderNeutral },
    { v: 'Keterangan', s: styleHeaderNeutral },
    { v: 'Debit', s: styleHeaderDebit },
    { v: '', s: styleHeaderDebit },
    { v: '', s: styleHeaderDebit },
    { v: 'Credit', s: styleHeaderCredit },
    { v: '', s: styleHeaderCredit },
    { v: '', s: styleHeaderCredit }
  ]);

  // Row 4 (index 4): Currency Subheader
  rows.push([
    { v: '', s: styleHeaderNeutral },
    { v: '', s: styleHeaderNeutral },
    { v: '', s: styleHeaderNeutral },
    { v: 'EGP', s: styleHeaderDebit },
    { v: 'IDR', s: styleHeaderDebit },
    { v: 'USD', s: styleHeaderDebit },
    { v: 'EGP', s: styleHeaderCredit },
    { v: 'IDR', s: styleHeaderCredit },
    { v: 'USD', s: styleHeaderCredit }
  ]);

  // Transaction rows
  entries.forEach((entry, idx) => {
    rows.push([
      { v: idx + 1, s: styleCellCenter },
      { v: formatDisplayDate(entry.date), s: styleCellCenter },
      { v: entry.description, s: styleCellLeft },
      { v: formatCurrencyValue(entry.debit.EGP), s: styleCellRight },
      { v: formatCurrencyValue(entry.debit.IDR), s: styleCellRight },
      { v: formatCurrencyValue(entry.debit.USD), s: styleCellRight },
      { v: formatCurrencyValue(entry.credit.EGP), s: styleCellRight },
      { v: formatCurrencyValue(entry.credit.IDR), s: styleCellRight },
      { v: formatCurrencyValue(entry.credit.USD), s: styleCellRight }
    ]);
  });

  // Blank separator row
  rows.push([
    { v: '', s: styleCellCenter },
    { v: '', s: styleCellCenter },
    { v: '', s: styleCellLeft },
    { v: '', s: styleCellRight },
    { v: '', s: styleCellRight },
    { v: '', s: styleCellRight },
    { v: '', s: styleCellRight },
    { v: '', s: styleCellRight },
    { v: '', s: styleCellRight }
  ]);

  // TOTAL Row
  const lastDate = entries.length > 0 ? formatDisplayDate(entries[entries.length - 1].date) : '';
  rows.push([
    { v: entries.length + 1, s: styleCellCenter },
    { v: lastDate, s: styleCellCenter },
    {
      v: 'TOTAL',
      s: {
        font: { bold: true, sz: 10, color: { rgb: '0F172A' } },
        alignment: { horizontal: 'left', vertical: 'center' },
        border: borderDoubleBottom
      }
    },
    { v: formatCurrencyValue(summary.totalDebit.EGP, 'EGP', true), s: styleTotalRow },
    { v: formatCurrencyValue(summary.totalDebit.IDR, 'IDR', true), s: styleTotalRow },
    { v: formatCurrencyValue(summary.totalDebit.USD, 'USD', true), s: styleTotalRow },
    { v: formatCurrencyValue(summary.totalCredit.EGP, 'EGP', true), s: styleTotalRow },
    { v: formatCurrencyValue(summary.totalCredit.IDR, 'IDR', true), s: styleTotalRow },
    { v: formatCurrencyValue(summary.totalCredit.USD, 'USD', true), s: styleTotalRow }
  ]);

  // Sisa Saldo Sebelum bagi hasil
  rows.push([
    { v: entries.length + 2, s: styleCellCenter },
    { v: '', s: styleCellCenter },
    {
      v: 'Sisa Saldo Sebelum bagi hasil',
      s: {
        font: { bold: true, sz: 10, color: { rgb: '0F172A' } },
        alignment: { horizontal: 'left', vertical: 'center' },
        border: borderThin
      }
    },
    { v: formatCurrencyValue(summary.balanceBeforeShare.EGP, 'EGP', true), s: styleTotalRow },
    { v: formatCurrencyValue(summary.balanceBeforeShare.IDR, 'IDR', true), s: styleTotalRow },
    { v: formatCurrencyValue(summary.balanceBeforeShare.USD, 'USD', true), s: styleTotalRow },
    { v: '', s: styleCellCenter },
    { v: '', s: styleCellCenter },
    { v: '', s: styleCellCenter }
  ]);

  // Upah pengurus row
  const feeLabel = `Upah pengurus (${settings.managerFeePercent}% x (USD pemasukan tamu) ${summary.guestIncomeUsd}USD)`;
  rows.push([
    { v: entries.length + 3, s: styleCellCenter },
    { v: '', s: styleCellCenter },
    { v: feeLabel, s: styleCellLeft },
    { v: '', s: styleCellCenter },
    { v: '', s: styleCellCenter },
    { v: '', s: styleCellCenter },
    { v: '', s: styleCellCenter },
    { v: '', s: styleCellCenter },
    {
      v: formatCurrencyValue(summary.managerFeeAmount, 'USD', true),
      s: styleYellowHighlight
    }
  ]);

  // Empty divider
  rows.push(['', '', '', '', '', '', '', '', '']);

  // Sisa Saldo homestay sebenarnya (Blue highlight)
  const finalBalanceRowIdx = rows.length;
  rows.push([
    { v: 'Sisa Saldo homestay sebenarnya', s: styleFinalBlue },
    { v: '', s: styleFinalBlue },
    { v: '', s: styleFinalBlue },
    { v: formatCurrencyValue(summary.finalBalance.EGP, 'EGP', true), s: styleFinalBlue },
    { v: formatCurrencyValue(summary.finalBalance.IDR, 'IDR', true), s: styleFinalBlue },
    { v: formatCurrencyValue(summary.finalBalance.USD, 'USD', true), s: styleFinalBlue },
    { v: '', s: styleCellCenter },
    { v: '', s: styleCellCenter },
    { v: '', s: styleCellCenter }
  ]);

  // SAR Orange Highlight Box right below EGP column
  const sarRowIdx = rows.length;
  rows.push([
    '',
    '',
    '',
    {
      v: formatCurrencyValue(summary.finalBalance.SAR, 'SAR', true),
      s: styleSarOrange
    },
    '',
    '',
    '',
    '',
    ''
  ]);

  const ws = XLSX.utils.aoa_to_sheet(rows);

  // Merge cells matching spreadsheet layout
  ws['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 8 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: 8 } },
    { s: { r: 3, c: 0 }, e: { r: 4, c: 0 } }, // No
    { s: { r: 3, c: 1 }, e: { r: 4, c: 1 } }, // Tanggal
    { s: { r: 3, c: 2 }, e: { r: 4, c: 2 } }, // Keterangan
    { s: { r: 3, c: 3 }, e: { r: 3, c: 5 } }, // Debit
    { s: { r: 3, c: 6 }, e: { r: 3, c: 8 } }, // Credit
    { s: { r: finalBalanceRowIdx, c: 0 }, e: { r: finalBalanceRowIdx, c: 2 } } // Sisa Saldo homestay sebenarnya
  ];

  ws['!cols'] = [
    { wch: 6 },
    { wch: 14 },
    { wch: 46 },
    { wch: 15 },
    { wch: 18 },
    { wch: 14 },
    { wch: 15 },
    { wch: 18 },
    { wch: 14 }
  ];

  ws['!rows'] = rows.map((_, i) => ({
    hpt: i === 0 ? 24 : i === 3 || i === 4 ? 22 : i === finalBalanceRowIdx ? 24 : 20
  }));

  XLSX.utils.book_append_sheet(wb, ws, 'Laporan Keuangan');

  const safeName = settings.appName.replace(/[^a-zA-Z0-9_-]/g, '_');
  const filename = `${safeName}_Laporan_Keuangan_${new Date().toISOString().slice(0, 10)}.xlsx`;
  XLSX.writeFile(wb, filename);
}

/**
 * Ekspor PDF Rapi & Profesional menggunakan jsPDF + AutoTable
 */
export function exportToCleanPDF(
  entries: TransactionEntry[],
  summary: CalculatedSummary,
  settings: AppSettings
) {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();

  // Header Banner
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 28, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text(settings.appName.toUpperCase(), 14, 12);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text(`${settings.homestaySubtitle} • Periode: ${settings.periodLabel}`, 14, 19);

  doc.setFontSize(9);
  doc.setTextColor(56, 189, 248);
  doc.text(`Dicetak: ${new Date().toLocaleDateString('id-ID')} | by MASIKI`, pageWidth - 14, 19, {
    align: 'right'
  });

  // Table rows
  const tableBody: any[] = entries.map((entry, idx) => [
    idx + 1,
    formatDisplayDate(entry.date),
    entry.description,
    formatCurrencyValue(entry.debit.EGP),
    formatCurrencyValue(entry.debit.IDR),
    formatCurrencyValue(entry.debit.USD),
    formatCurrencyValue(entry.credit.EGP),
    formatCurrencyValue(entry.credit.IDR),
    formatCurrencyValue(entry.credit.USD)
  ]);

  // Summary Rows inside table
  tableBody.push([
    { content: 'TOTAL', colSpan: 3, styles: { fontStyle: 'bold', fillColor: [241, 245, 249] } },
    {
      content: formatCurrencyValue(summary.totalDebit.EGP, 'EGP', true),
      styles: { fontStyle: 'bold', halign: 'right', fillColor: [241, 245, 249] }
    },
    {
      content: formatCurrencyValue(summary.totalDebit.IDR, 'IDR', true),
      styles: { fontStyle: 'bold', halign: 'right', fillColor: [241, 245, 249] }
    },
    {
      content: formatCurrencyValue(summary.totalDebit.USD, 'USD', true),
      styles: { fontStyle: 'bold', halign: 'right', fillColor: [241, 245, 249] }
    },
    {
      content: formatCurrencyValue(summary.totalCredit.EGP, 'EGP', true),
      styles: { fontStyle: 'bold', halign: 'right', fillColor: [241, 245, 249] }
    },
    {
      content: formatCurrencyValue(summary.totalCredit.IDR, 'IDR', true),
      styles: { fontStyle: 'bold', halign: 'right', fillColor: [241, 245, 249] }
    },
    {
      content: formatCurrencyValue(summary.totalCredit.USD, 'USD', true),
      styles: { fontStyle: 'bold', halign: 'right', fillColor: [241, 245, 249] }
    }
  ]);

  tableBody.push([
    {
      content: 'Sisa Saldo Sebelum Bagi Hasil',
      colSpan: 3,
      styles: { fontStyle: 'bold', fillColor: [248, 250, 252] }
    },
    {
      content: formatCurrencyValue(summary.balanceBeforeShare.EGP, 'EGP', true),
      styles: { fontStyle: 'bold', halign: 'right', fillColor: [248, 250, 252] }
    },
    {
      content: formatCurrencyValue(summary.balanceBeforeShare.IDR, 'IDR', true),
      styles: { fontStyle: 'bold', halign: 'right', fillColor: [248, 250, 252] }
    },
    {
      content: formatCurrencyValue(summary.balanceBeforeShare.USD, 'USD', true),
      styles: { fontStyle: 'bold', halign: 'right', fillColor: [248, 250, 252] }
    },
    { content: '', colSpan: 3, styles: { fillColor: [248, 250, 252] } }
  ]);

  tableBody.push([
    {
      content: `Upah Pengurus (${settings.managerFeePercent}% x USD Pemasukan Tamu $${summary.guestIncomeUsd})`,
      colSpan: 3,
      styles: { fontStyle: 'normal' }
    },
    { content: '', colSpan: 5 },
    {
      content: formatCurrencyValue(summary.managerFeeAmount, 'USD', true),
      styles: { fontStyle: 'bold', halign: 'right', fillColor: [254, 240, 138] }
    }
  ]);

  tableBody.push([
    {
      content: 'SISA SALDO HOMESTAY SEBENARNYA',
      colSpan: 3,
      styles: { fontStyle: 'bold', fillColor: [219, 234, 254], textColor: [15, 23, 42] }
    },
    {
      content: `${formatCurrencyValue(summary.finalBalance.EGP, 'EGP', true)}
(${formatCurrencyValue(summary.finalBalance.SAR, 'SAR', true)})`,
      styles: {
        fontStyle: 'bold',
        halign: 'right',
        fillColor: [219, 234, 254],
        textColor: [15, 23, 42]
      }
    },
    {
      content: formatCurrencyValue(summary.finalBalance.IDR, 'IDR', true),
      styles: {
        fontStyle: 'bold',
        halign: 'right',
        fillColor: [219, 234, 254],
        textColor: [15, 23, 42]
      }
    },
    {
      content: formatCurrencyValue(summary.finalBalance.USD, 'USD', true),
      styles: {
        fontStyle: 'bold',
        halign: 'right',
        fillColor: [219, 234, 254],
        textColor: [15, 23, 42]
      }
    },
    { content: '', colSpan: 3, styles: { fillColor: [219, 234, 254] } }
  ]);

  autoTable(doc, {
    startY: 34,
    head: [
      [
        { content: 'No', rowSpan: 2, styles: { halign: 'center', valign: 'middle' } },
        { content: 'Tanggal', rowSpan: 2, styles: { halign: 'center', valign: 'middle' } },
        { content: 'Keterangan', rowSpan: 2, styles: { halign: 'left', valign: 'middle' } },
        {
          content: 'DEBIT (Pemasukan / Saldo)',
          colSpan: 3,
          styles: { halign: 'center', fillColor: [209, 231, 221], textColor: [20, 83, 45] }
        },
        {
          content: 'CREDIT (Pengeluaran / Bagi Hasil)',
          colSpan: 3,
          styles: { halign: 'center', fillColor: [248, 215, 218], textColor: [136, 19, 55] }
        }
      ],
      [
        {
          content: 'EGP',
          styles: { halign: 'right', fillColor: [209, 231, 221], textColor: [20, 83, 45] }
        },
        {
          content: 'IDR',
          styles: { halign: 'right', fillColor: [209, 231, 221], textColor: [20, 83, 45] }
        },
        {
          content: 'USD',
          styles: { halign: 'right', fillColor: [209, 231, 221], textColor: [20, 83, 45] }
        },
        {
          content: 'EGP',
          styles: { halign: 'right', fillColor: [248, 215, 218], textColor: [136, 19, 55] }
        },
        {
          content: 'IDR',
          styles: { halign: 'right', fillColor: [248, 215, 218], textColor: [136, 19, 55] }
        },
        {
          content: 'USD',
          styles: { halign: 'right', fillColor: [248, 215, 218], textColor: [136, 19, 55] }
        }
      ]
    ],
    body: tableBody,
    theme: 'grid',
    styles: {
      fontSize: 8.5,
      cellPadding: 2.5,
      lineColor: [203, 213, 225],
      lineWidth: 0.2
    },
    headStyles: {
      fillColor: [241, 245, 249],
      textColor: [15, 23, 42],
      fontStyle: 'bold'
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 10 },
      1: { halign: 'center', cellWidth: 24 },
      2: { halign: 'left', cellWidth: 85 },
      3: { halign: 'right' },
      4: { halign: 'right' },
      5: { halign: 'right' },
      6: { halign: 'right' },
      7: { halign: 'right' },
      8: { halign: 'right' }
    },
    didDrawPage: (data) => {
      const pageHeight = doc.internal.pageSize.getHeight();
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(settings.reportFooterNote, 14, pageHeight - 8);
      doc.text(`Halaman ${data.pageNumber} • by MASIKI`, pageWidth - 14, pageHeight - 8, {
        align: 'right'
      });
    }
  });

  const safeName = settings.appName.replace(/[^a-zA-Z0-9_-]/g, '_');
  const filename = `${safeName}_Laporan_Keuangan_${new Date().toISOString().slice(0, 10)}.pdf`;
  doc.save(filename);
}
