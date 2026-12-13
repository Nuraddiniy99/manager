import React, { useState } from 'react';
import {
  Search,
  Edit2,
  Trash2,
  Plus,
  Filter,
  FileSpreadsheet,
  Sparkles,
  ArrowUpDown
} from 'lucide-react';
import { AppSettings, CalculatedSummary, TransactionEntry } from '../types';
import { formatCurrencyValue, formatDisplayDate } from '../utils/calculations';

interface Props {
  entries: TransactionEntry[];
  summary: CalculatedSummary;
  settings: AppSettings;
  onEdit: (entry: TransactionEntry) => void;
  onDelete: (id: string) => void;
  onOpenNew: () => void;
}

export const LedgerSpreadsheetTable: React.FC<Props> = ({
  entries,
  summary,
  settings,
  onEdit,
  onDelete,
  onOpenNew
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSide, setFilterSide] = useState<'all' | 'debit' | 'credit'>('all');

  const filteredEntries = entries.filter((item) => {
    const matchesSearch =
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      formatDisplayDate(item.date).includes(searchTerm);

    if (!matchesSearch) return false;
    if (filterSide === 'debit') {
      return item.debit.EGP > 0 || item.debit.IDR > 0 || item.debit.USD > 0 || item.debit.SAR > 0;
    }
    if (filterSide === 'credit') {
      return (
        item.credit.EGP > 0 || item.credit.IDR > 0 || item.credit.USD > 0 || item.credit.SAR > 0
      );
    }
    return true;
  });

  const lastDate = entries.length > 0 ? formatDisplayDate(entries[entries.length - 1].date) : '-';

  return (
    <section className="liquid-glass rounded-3xl overflow-hidden">
      {/* Toolbar Header */}
      <div className="p-4 sm:p-5 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-sky-400" />
            Buku Besar Keuangan Homestay
          </h2>
          <p className="text-xs opacity-70">
            Struktur standar Debit (Pemasukan) & Credit (Pengeluaran) multi-mata uang
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Search Input */}
          <div className="relative flex-1 sm:flex-initial min-w-[200px]">
            <Search className="w-4 h-4 opacity-50 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari keterangan / tanggal..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-white/5 border border-white/15 focus:border-sky-400 outline-none text-xs"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center rounded-xl bg-black/20 p-1 border border-white/10 text-xs">
            <button
              type="button"
              onClick={() => setFilterSide('all')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                filterSide === 'all' ? 'bg-sky-500 text-slate-950 font-semibold' : 'opacity-70'
              }`}
            >
              Semua
            </button>
            <button
              type="button"
              onClick={() => setFilterSide('debit')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                filterSide === 'debit'
                  ? 'bg-emerald-500 text-slate-950 font-semibold'
                  : 'opacity-70'
              }`}
            >
              Debit
            </button>
            <button
              type="button"
              onClick={() => setFilterSide('credit')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                filterSide === 'credit' ? 'bg-rose-500 text-white font-semibold' : 'opacity-70'
              }`}
            >
              Credit
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Spreadsheet Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[13px]">
          <thead>
            {/* Group Header Row (persis gambar spreadsheet) */}
            <tr className="border-b border-white/15">
              <th
                rowSpan={2}
                className="py-2.5 px-2.5 text-center font-bold border-r border-white/10 bg-white/5 w-11"
              >
                No
              </th>
              <th
                rowSpan={2}
                className="py-2.5 px-3 text-center font-bold border-r border-white/10 bg-white/5 w-28"
              >
                Tanggal
              </th>
              <th
                rowSpan={2}
                className="py-2.5 px-3.5 text-left font-bold border-r border-white/15 bg-white/5 min-w-[230px]"
              >
                Keterangan
              </th>
              <th
                colSpan={3}
                className="py-2 px-3 text-center font-bold border-r border-white/15 bg-emerald-500/20 text-emerald-300"
              >
                Debit
              </th>
              <th
                colSpan={3}
                className="py-2 px-3 text-center font-bold border-r border-white/10 bg-rose-500/20 text-rose-300"
              >
                Credit
              </th>
              <th
                rowSpan={2}
                className="py-2.5 px-2.5 text-center font-bold bg-white/5 w-20"
              >
                Aksi
              </th>
            </tr>

            {/* Currency Subheader Row */}
            <tr className="border-b border-white/20 text-[11px] uppercase tracking-wider">
              <th className="py-2 px-2.5 text-right font-semibold border-r border-white/10 bg-emerald-500/10 text-emerald-200 min-w-[88px]">
                EGP
              </th>
              <th className="py-2 px-2.5 text-right font-semibold border-r border-white/10 bg-emerald-500/10 text-emerald-200 min-w-[105px]">
                IDR
              </th>
              <th className="py-2 px-2.5 text-right font-semibold border-r border-white/15 bg-emerald-500/10 text-emerald-200 min-w-[82px]">
                USD
              </th>
              <th className="py-2 px-2.5 text-right font-semibold border-r border-white/10 bg-rose-500/10 text-rose-200 min-w-[88px]">
                EGP
              </th>
              <th className="py-2 px-2.5 text-right font-semibold border-r border-white/10 bg-rose-500/10 text-rose-200 min-w-[105px]">
                IDR
              </th>
              <th className="py-2 px-2.5 text-right font-semibold border-r border-white/10 bg-rose-500/10 text-rose-200 min-w-[82px]">
                USD
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/10">
            {filteredEntries.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-12 px-4 text-center">
                  <div className="max-w-sm mx-auto space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center mx-auto text-sky-400">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">
                        {entries.length === 0
                          ? 'Belum Ada Data Transaksi Keuangan (0 Data)'
                          : 'Tidak ada baris yang cocok dengan pencarian'}
                      </p>
                      <p className="text-xs opacity-70 mt-1">
                        {entries.length === 0
                          ? 'Semua item keterangan homestay sudah siap di dropdown. Klik tombol di bawah untuk mulai mencatat.'
                          : 'Coba ubah kata kunci pencarian atau filter Debit/Credit.'}
                      </p>
                    </div>
                    {entries.length === 0 && (
                      <button
                        type="button"
                        onClick={onOpenNew}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/20 transition-all"
                      >
                        <Plus className="w-4 h-4" />
                        Input Transaksi Pertama
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              filteredEntries.map((item, idx) => (
                <tr
                  key={item.id}
                  className="hover:bg-white/5 transition-colors group"
                >
                  <td className="py-2.5 px-2.5 text-center font-mono opacity-70 border-r border-white/10">
                    {idx + 1}
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono text-xs border-r border-white/10 whitespace-nowrap">
                    {formatDisplayDate(item.date)}
                  </td>
                  <td className="py-2.5 px-3.5 border-r border-white/15">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{item.description}</span>
                      {item.isGuestIncome && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-400/30 font-semibold shrink-0">
                          Tamu
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Debit Columns */}
                  <td className="py-2.5 px-2.5 text-right font-mono text-emerald-300 border-r border-white/10 whitespace-nowrap">
                    {formatCurrencyValue(item.debit.EGP, 'EGP')}
                  </td>
                  <td className="py-2.5 px-2.5 text-right font-mono text-emerald-300 border-r border-white/10 whitespace-nowrap">
                    {formatCurrencyValue(item.debit.IDR, 'IDR')}
                  </td>
                  <td className="py-2.5 px-2.5 text-right font-mono text-emerald-300 border-r border-white/15 whitespace-nowrap">
                    {formatCurrencyValue(item.debit.USD, 'USD')}
                  </td>

                  {/* Credit Columns */}
                  <td className="py-2.5 px-2.5 text-right font-mono text-rose-300 border-r border-white/10 whitespace-nowrap">
                    {formatCurrencyValue(item.credit.EGP, 'EGP')}
                  </td>
                  <td className="py-2.5 px-2.5 text-right font-mono text-rose-300 border-r border-white/10 whitespace-nowrap">
                    {formatCurrencyValue(item.credit.IDR, 'IDR')}
                  </td>
                  <td className="py-2.5 px-2.5 text-right font-mono text-rose-300 border-r border-white/10 whitespace-nowrap">
                    {formatCurrencyValue(item.credit.USD, 'USD')}
                  </td>

                  {/* Row Actions */}
                  <td className="py-2 px-2 text-center whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        title="Edit baris ini"
                        className="p-1.5 rounded-lg hover:bg-sky-500/20 text-sky-300 transition-colors"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        title="Hapus baris ini"
                        className="p-1.5 rounded-lg hover:bg-rose-500/20 text-rose-300 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>

          {/* Rekapitulasi Bawah Persis Seperti Gambar Spreadsheet */}
          <tfoot className="border-t-2 border-white/25 font-semibold">
            {/* Baris TOTAL */}
            <tr className="bg-white/5 border-b border-white/15">
              <td className="py-2.5 px-2.5 text-center font-mono opacity-70 border-r border-white/10">
                {entries.length + 1}
              </td>
              <td className="py-2.5 px-3 text-center font-mono text-xs border-r border-white/10">
                {lastDate}
              </td>
              <td className="py-2.5 px-3.5 font-bold tracking-wide border-r border-white/15">
                TOTAL
              </td>
              <td className="py-2.5 px-2.5 text-right font-mono text-emerald-300 border-r border-white/10">
                {formatCurrencyValue(summary.totalDebit.EGP, 'EGP', true)}
              </td>
              <td className="py-2.5 px-2.5 text-right font-mono text-emerald-300 border-r border-white/10">
                {formatCurrencyValue(summary.totalDebit.IDR, 'IDR', true)}
              </td>
              <td className="py-2.5 px-2.5 text-right font-mono text-emerald-300 border-r border-white/15">
                {formatCurrencyValue(summary.totalDebit.USD, 'USD', true)}
              </td>
              <td className="py-2.5 px-2.5 text-right font-mono text-rose-300 border-r border-white/10">
                {formatCurrencyValue(summary.totalCredit.EGP, 'EGP', true)}
              </td>
              <td className="py-2.5 px-2.5 text-right font-mono text-rose-300 border-r border-white/10">
                {formatCurrencyValue(summary.totalCredit.IDR, 'IDR', true)}
              </td>
              <td className="py-2.5 px-2.5 text-right font-mono text-rose-300 border-r border-white/10">
                {formatCurrencyValue(summary.totalCredit.USD, 'USD', true)}
              </td>
              <td />
            </tr>

            {/* Sisa Saldo Sebelum bagi hasil */}
            <tr className="border-b border-white/15">
              <td className="py-2.5 px-2.5 text-center font-mono opacity-70 border-r border-white/10">
                {entries.length + 2}
              </td>
              <td className="py-2.5 px-3 border-r border-white/10" />
              <td className="py-2.5 px-3.5 border-r border-white/15">
                Sisa Saldo Sebelum bagi hasil
              </td>
              <td className="py-2.5 px-2.5 text-right font-mono border-r border-white/10">
                {formatCurrencyValue(summary.balanceBeforeShare.EGP, 'EGP', true)}
              </td>
              <td className="py-2.5 px-2.5 text-right font-mono border-r border-white/10">
                {formatCurrencyValue(summary.balanceBeforeShare.IDR, 'IDR', true)}
              </td>
              <td className="py-2.5 px-2.5 text-right font-mono border-r border-white/15">
                {formatCurrencyValue(summary.balanceBeforeShare.USD, 'USD', true)}
              </td>
              <td className="border-r border-white/10" />
              <td className="border-r border-white/10" />
              <td className="border-r border-white/10" />
              <td />
            </tr>

            {/* Upah pengurus (40% x (USD pemasukan tamu)) */}
            <tr className="border-b border-white/20">
              <td className="py-2.5 px-2.5 text-center font-mono opacity-70 border-r border-white/10">
                {entries.length + 3}
              </td>
              <td className="py-2.5 px-3 border-r border-white/10" />
              <td className="py-2.5 px-3.5 font-normal border-r border-white/15">
                Upah pengurus ({settings.managerFeePercent}% x (USD pemasukan tamu)){' '}
                <span className="font-mono font-semibold text-sky-400">
                  {summary.guestIncomeUsd}USD
                </span>
              </td>
              <td className="border-r border-white/10" />
              <td className="border-r border-white/10" />
              <td className="border-r border-white/15" />
              <td className="border-r border-white/10" />
              <td className="border-r border-white/10" />
              <td className="py-2.5 px-2.5 text-right font-mono font-bold bg-amber-400/25 text-amber-200 border-r border-white/10">
                {formatCurrencyValue(summary.managerFeeAmount, 'USD', true)}
              </td>
              <td />
            </tr>

            {/* Sisa Saldo homestay sebenarnya (Highlight Biru + Lencana Oranye SAR) */}
            <tr className="bg-sky-500/20">
              <td
                colSpan={3}
                className="py-3 px-4 text-center font-bold text-sm border-r border-white/15 text-sky-200"
              >
                Sisa Saldo homestay sebenarnya
              </td>
              <td className="py-2.5 px-2.5 text-center font-mono font-bold border-r border-white/10">
                <div>{formatCurrencyValue(summary.finalBalance.EGP, 'EGP', true)}</div>
                <div className="mt-1 inline-block px-2 py-0.5 rounded bg-orange-500 text-white text-[11px] font-bold shadow">
                  {formatCurrencyValue(summary.finalBalance.SAR, 'SAR', true)}
                </div>
              </td>
              <td className="py-2.5 px-2.5 text-center font-mono font-bold border-r border-white/10">
                {formatCurrencyValue(summary.finalBalance.IDR, 'IDR', true)}
              </td>
              <td className="py-2.5 px-2.5 text-center font-mono font-bold border-r border-white/15">
                {formatCurrencyValue(summary.finalBalance.USD, 'USD', true)}
              </td>
              <td colSpan={4} />
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
};
