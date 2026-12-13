export type CurrencyCode = 'EGP' | 'IDR' | 'USD' | 'SAR';

export type TransactionType = 'debit' | 'credit';

export type EntryCategory =
  | 'opening_balance'
  | 'guest_income'
  | 'currency_exchange'
  | 'operational'
  | 'maintenance'
  | 'utilities'
  | 'supplies'
  | 'withdrawal'
  | 'other';

export interface TransactionEntry {
  id: string;
  no?: number | string;
  date: string; // YYYY-MM-DD
  description: string;
  category: EntryCategory;
  isGuestIncome?: boolean; // Penanda khusus untuk basis perhitungan Upah Pengurus (40% x USD pemasukan tamu)
  debit: {
    EGP: number;
    IDR: number;
    USD: number;
    SAR: number;
  };
  credit: {
    EGP: number;
    IDR: number;
    USD: number;
    SAR: number;
  };
  notes?: string;
  createdAt: number;
}

export interface DropdownItem {
  id: string;
  label: string;
  defaultType: TransactionType;
  defaultCurrency: CurrencyCode;
  defaultAmount?: number;
  category: EntryCategory;
  isGuestIncome?: boolean;
}

export interface AppSettings {
  appName: string;
  homestaySubtitle: string;
  logoType: 'emoji' | 'image';
  logoEmoji: string;
  logoImageBase64: string;
  managerFeePercent: number; // Default 40% sesuai gambar (40% x USD pemasukan tamu)
  managerFeeBaseCurrency: CurrencyCode; // Default 'USD'
  managerFeeLabel: string;
  openingSarBalance: number; // Default 200 SAR seperti di footer gambar
  themeMode: 'dark' | 'light';
  accentPreset: 'liquid-ocean' | 'aurora-emerald' | 'graphite-silver' | 'warm-sand';
  glassIntensity: 'subtle' | 'balanced' | 'vivid';
  periodLabel: string;
  reportFooterNote: string;
}

export interface CalculatedSummary {
  totalDebit: Record<CurrencyCode, number>;
  totalCredit: Record<CurrencyCode, number>;
  balanceBeforeShare: Record<CurrencyCode, number>;
  guestIncomeUsd: number;
  managerFeeAmount: number;
  finalBalance: Record<CurrencyCode, number>;
  entryCount: number;
}
