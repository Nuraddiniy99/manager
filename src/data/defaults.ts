import { AppSettings, DropdownItem } from '../types';

export const DEFAULT_APP_SETTINGS: AppSettings = {
  appName: 'Homestay Ledger',
  homestaySubtitle: 'Laporan Keuangan & Operasional',
  logoType: 'emoji',
  logoEmoji: '🏛️',
  logoImageBase64: '',
  managerFeePercent: 40,
  managerFeeBaseCurrency: 'USD',
  managerFeeLabel: 'Upah pengurus (40% x (USD pemasukan tamu))',
  openingSarBalance: 200,
  themeMode: 'dark',
  accentPreset: 'liquid-ocean',
  glassIntensity: 'balanced',
  periodLabel: 'Periode Berjalan',
  reportFooterNote: 'Dokumen dicetak otomatis melalui sistem pembukuan digital Homestay Ledger — by MASIKI'
};

export const DEFAULT_DROPDOWN_ITEMS: DropdownItem[] = [
  // Saldo & Pemasukan (Debit)
  {
    id: 'dd-01',
    label: 'Sisa Saldo Bulan Lalu',
    defaultType: 'debit',
    defaultCurrency: 'EGP',
    category: 'opening_balance'
  },
  {
    id: 'dd-02',
    label: 'Pemasukan Tamu Homestay',
    defaultType: 'debit',
    defaultCurrency: 'USD',
    category: 'guest_income',
    isGuestIncome: true
  },
  {
    id: 'dd-03',
    label: 'Pemasukan A/n Tamu (8 hari)',
    defaultType: 'debit',
    defaultCurrency: 'USD',
    defaultAmount: 400,
    category: 'guest_income',
    isGuestIncome: true
  },
  {
    id: 'dd-04',
    label: 'Tukar USD',
    defaultType: 'debit',
    defaultCurrency: 'EGP',
    category: 'currency_exchange'
  },
  {
    id: 'dd-05',
    label: 'Tukar IDR',
    defaultType: 'debit',
    defaultCurrency: 'EGP',
    category: 'currency_exchange'
  },

  // Pengeluaran Operasional & Transport (Credit) - Semua nama diambil dari gambar spreadsheet
  {
    id: 'dd-06',
    label: 'Penarikan saldo anak ust Anwar 100$',
    defaultType: 'credit',
    defaultCurrency: 'USD',
    defaultAmount: 100,
    category: 'withdrawal'
  },
  {
    id: 'dd-07',
    label: 'PP Homestay dan bersih bersih (anak ust Anwar)',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 140,
    category: 'operational'
  },
  {
    id: 'dd-08',
    label: 'Beli Pengharum ruangan',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 70,
    category: 'supplies'
  },
  {
    id: 'dd-09',
    label: 'Isi Listrik 300',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 310,
    category: 'utilities'
  },
  {
    id: 'dd-10',
    label: 'Isi Listrik 350',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 350,
    category: 'utilities'
  },
  {
    id: 'dd-11',
    label: 'Isi Gas 150',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 160,
    category: 'utilities'
  },
  {
    id: 'dd-12',
    label: 'PP Homestay',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 80,
    category: 'operational'
  },
  {
    id: 'dd-13',
    label: 'Bayar Siyanah 3 bulan',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 1650,
    category: 'maintenance'
  },
  {
    id: 'dd-14',
    label: 'PP Homestay service AC',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 60,
    category: 'maintenance'
  },
  {
    id: 'dd-15',
    label: 'Service AC 3 buah (isi freon, ganti starter dll)',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 5500,
    category: 'maintenance'
  },
  {
    id: 'dd-16',
    label: 'Uang Syai ammu nasir Service AC',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 200,
    category: 'maintenance'
  },
  {
    id: 'dd-17',
    label: 'Sabun Cuci (untuk selimut)',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 80,
    category: 'supplies'
  },
  {
    id: 'dd-18',
    label: 'Sabun Piring',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 45,
    category: 'supplies'
  },
  {
    id: 'dd-19',
    label: 'Tisu 2 buah',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 70,
    category: 'supplies'
  },
  {
    id: 'dd-20',
    label: 'PP homestay cekin',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 80,
    category: 'operational'
  },
  {
    id: 'dd-21',
    label: 'ganti 2 lampu @300 x2 dan Uang syabbak 200',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 800,
    category: 'maintenance'
  },
  {
    id: 'dd-22',
    label: 'Beli Handuk @170x3',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 510,
    category: 'supplies'
  },
  {
    id: 'dd-23',
    label: 'PP homestay (diminta temenin ke Pyramid)',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 95,
    category: 'operational'
  },
  {
    id: 'dd-24',
    label: 'Beli serokan sampah',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 80,
    category: 'supplies'
  },
  {
    id: 'dd-25',
    label: 'Beli Pel an',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 100,
    category: 'supplies'
  },
  {
    id: 'dd-26',
    label: 'Beli panci',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 250,
    category: 'supplies'
  },
  {
    id: 'dd-27',
    label: 'PP homestay hari ke 3',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 60,
    category: 'operational'
  },
  {
    id: 'dd-28',
    label: 'PP kebersihan 6 hari @35le PP',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 210,
    category: 'operational'
  },
  {
    id: 'dd-29',
    label: 'PP Cekout',
    defaultType: 'credit',
    defaultCurrency: 'EGP',
    defaultAmount: 60,
    category: 'operational'
  }
];
