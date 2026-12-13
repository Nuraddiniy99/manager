import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Percent,
  Coins,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles
} from 'lucide-react';
import { AppSettings, CalculatedSummary, CurrencyCode } from '../types';
import { formatCurrencyValue } from '../utils/calculations';

interface Props {
  summary: CalculatedSummary;
  settings: AppSettings;
  onQuickAdd: (type: 'debit' | 'credit') => void;
}

export const DashboardSummary: React.FC<Props> = ({ summary, settings, onQuickAdd }) => {
  const currencies: { code: CurrencyCode; label: string; symbol: string; badge: string }[] = [
    { code: 'EGP', label: 'Pound Mesir', symbol: 'Le', badge: 'bg-sky-500/20 text-sky-300 border-sky-400/30' },
    { code: 'IDR', label: 'Rupiah Indonesia', symbol: 'Rp', badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30' },
    { code: 'USD', label: 'Dolar Amerika', symbol: '$', badge: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/30' },
    { code: 'SAR', label: 'Riyal Saudi', symbol: 'SAR', badge: 'bg-amber-500/20 text-amber-300 border-amber-400/30' }
  ];

  // Visual progress bar ratio Debit vs Credit per currency
  const getRatio = (debit: number, credit: number) => {
    const total = Math.abs(debit) + Math.abs(credit);
    if (total === 0) return 50;
    return Math.min(95, Math.max(5, Math.round((Math.abs(debit) / total) * 100)));
  };

  return (
    <section className="space-y-4">
      {/* Top Hero Balance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {currencies.map((cur) => {
          const finalVal = summary.finalBalance[cur.code];
          const debitVal = summary.totalDebit[cur.code];
          const creditVal =
            cur.code === 'USD'
              ? summary.totalCredit.USD + summary.managerFeeAmount
              : summary.totalCredit[cur.code];
          const ratio = getRatio(debitVal, creditVal);

          return (
            <div
              key={cur.code}
              className="liquid-glass rounded-3xl p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 relative overflow-hidden group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${cur.badge}`}>
                  {cur.code} • {cur.label}
                </span>
                <Wallet className="w-4 h-4 opacity-50 group-hover:opacity-90 transition-opacity" />
              </div>

              <div className="mb-1">
                <p className="text-[11px] uppercase tracking-wider opacity-60 font-medium">
                  Sisa Saldo Sebenarnya
                </p>
                <p
                  className={`text-2xl sm:text-[26px] font-bold tracking-tight font-mono mt-0.5 ${
                    finalVal < 0 ? 'text-rose-400' : ''
                  }`}
                >
                  {formatCurrencyValue(finalVal, cur.code, true)}
                </p>
              </div>

              {/* Mini Progress Bar Debit vs Credit */}
              <div className="mt-3 pt-3 border-t border-white/10">
                <div className="flex justify-between text-[11px] mb-1.5 opacity-80">
                  <span className="flex items-center gap-1 text-emerald-400 font-medium">
                    <ArrowUpRight className="w-3 h-3" />
                    {formatCurrencyValue(debitVal, cur.code, true)}
                  </span>
                  <span className="flex items-center gap-1 text-rose-400 font-medium">
                    <ArrowDownRight className="w-3 h-3" />
                    {formatCurrencyValue(creditVal, cur.code, true)}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-rose-500/25 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-sky-400 rounded-full transition-all duration-500"
                    style={{ width: `${ratio}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Profit Sharing & Quick Action Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
        {/* Card Perhitungan Bagi Hasil / Upah Pengurus */}
        <div className="liquid-glass rounded-3xl p-4 sm:p-5 lg:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/30">
                <Percent className="w-4 h-4" />
              </span>
              <h3 className="text-sm font-semibold">
                Kalkulasi Otomatis Bagi Hasil Pengurus ({settings.managerFeePercent}%)
              </h3>
            </div>
            <p className="text-xs opacity-75 leading-relaxed">
              Basis Pemasukan Tamu USD:{' '}
              <strong className="font-mono text-sky-400">
                {formatCurrencyValue(summary.guestIncomeUsd, 'USD', true)}
              </strong>{' '}
              • Sisa Saldo USD Sebelum Bagi Hasil:{' '}
              <strong className="font-mono">
                {formatCurrencyValue(summary.balanceBeforeShare.USD, 'USD', true)}
              </strong>
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-4 py-2.5 rounded-2xl bg-amber-400/15 border border-amber-400/30 text-right">
              <span className="block text-[10px] uppercase tracking-wider text-amber-300/90 font-semibold">
                Upah Pengurus ({settings.managerFeePercent}%)
              </span>
              <span className="text-lg font-bold font-mono text-amber-300">
                {formatCurrencyValue(summary.managerFeeAmount, 'USD', true)}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Entry Buttons */}
        <div className="liquid-glass rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider opacity-70 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              Catat Transaksi Cepat
            </span>
            <span className="text-xs opacity-60 font-mono">{summary.entryCount} Baris</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onQuickAdd('debit')}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 font-semibold text-xs sm:text-sm transition-all active:scale-95"
            >
              <TrendingUp className="w-4 h-4" />
              + Pemasukan
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd('credit')}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-400/30 font-semibold text-xs sm:text-sm transition-all active:scale-95"
            >
              <TrendingDown className="w-4 h-4" />
              - Pengeluaran
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
