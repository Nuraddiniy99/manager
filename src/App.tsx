import React, { useState, useEffect, useMemo } from 'react';
import {
  Plus,
  FileSpreadsheet,
  FileText,
  Settings,
  Sun,
  Moon,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import {
  AppSettings,
  DropdownItem,
  TransactionEntry,
  TransactionType
} from './types';
import { DEFAULT_APP_SETTINGS, DEFAULT_DROPDOWN_ITEMS } from './data/defaults';
import { calculateLedgerSummary } from './utils/calculations';
import { exportToExcelSpreadsheet, exportToCleanPDF } from './utils/exportReports';
import { DashboardSummary } from './components/DashboardSummary';
import { LedgerSpreadsheetTable } from './components/LedgerSpreadsheetTable';
import { TransactionFormModal } from './components/TransactionFormModal';
import { CustomizationModal } from './components/CustomizationModal';

const STORAGE_KEYS = {
  ENTRIES: 'masiki_homestay_entries_v1',
  DROPDOWNS: 'masiki_homestay_dropdowns_v1',
  SETTINGS: 'masiki_homestay_settings_v1'
};

export function App() {
  // Default 0 data keuangan sesuai permintaan user
  const [entries, setEntries] = useState<TransactionEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ENTRIES);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Default dropdown berisi semua nama keterangan dari gambar spreadsheet
  const [dropdownItems, setDropdownItems] = useState<DropdownItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.DROPDOWNS);
      return saved ? JSON.parse(saved) : DEFAULT_DROPDOWN_ITEMS;
    } catch {
      return DEFAULT_DROPDOWN_ITEMS;
    }
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return saved ? { ...DEFAULT_APP_SETTINGS, ...JSON.parse(saved) } : DEFAULT_APP_SETTINGS;
    } catch {
      return DEFAULT_APP_SETTINGS;
    }
  });

  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [txModalDefaultType, setTxModalDefaultType] = useState<TransactionType>('credit');
  const [editingEntry, setEditingEntry] = useState<TransactionEntry | null>(null);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2600);
  };

  // Persist to Browser LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DROPDOWNS, JSON.stringify(dropdownItems));
  }, [dropdownItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    const root = document.documentElement;
    if (settings.themeMode === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    root.setAttribute('data-preset', settings.accentPreset);
    root.setAttribute('data-glass', settings.glassIntensity);
    document.title = `${settings.appName} — by MASIKI`;
  }, [settings]);

  const summary = useMemo(
    () => calculateLedgerSummary(entries, settings),
    [entries, settings]
  );

  const handleSaveEntry = (
    payload: Omit<TransactionEntry, 'id' | 'createdAt'>,
    editingId?: string
  ) => {
    if (editingId) {
      setEntries((prev) =>
        prev.map((item) => (item.id === editingId ? { ...item, ...payload } : item))
      );
      showToast('Transaksi berhasil diperbarui');
    } else {
      const newEntry: TransactionEntry = {
        ...payload,
        id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: Date.now()
      };
      setEntries((prev) => [...prev, newEntry]);
      showToast('Transaksi ditambahkan ke laporan');
    }
    setEditingEntry(null);
  };

  const handleDeleteEntry = (id: string) => {
    if (window.confirm('Hapus baris transaksi ini?')) {
      setEntries((prev) => prev.filter((e) => e.id !== id));
      showToast('Baris transaksi dihapus');
    }
  };

  const handleAddDropdownItem = (item: Omit<DropdownItem, 'id'>) => {
    const newItem: DropdownItem = {
      ...item,
      id: `dd-${Date.now()}`
    };
    setDropdownItems((prev) => [newItem, ...prev]);
    showToast(`"${item.label}" ditambahkan ke dropdown`);
  };

  const handleDeleteDropdownItem = (id: string) => {
    setDropdownItems((prev) => prev.filter((item) => item.id !== id));
    showToast('Item dihapus dari dropdown');
  };

  const handleOpenQuickAdd = (type: TransactionType) => {
    setEditingEntry(null);
    setTxModalDefaultType(type);
    setIsTxModalOpen(true);
  };

  const handleExportExcel = () => {
    exportToExcelSpreadsheet(entries, summary, settings);
    showToast('File Excel (.xlsx) berhasil diunduh!');
  };

  const handleExportPdf = () => {
    exportToCleanPDF(entries, summary, settings);
    showToast('Laporan PDF rapi berhasil diunduh!');
  };

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Liquid Glass Ambient Background */}
      <div className="ambient-mesh" />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 liquid-glass-elevated px-4 py-3 rounded-2xl border border-sky-400/40 flex items-center gap-2.5 text-xs sm:text-sm font-semibold shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Glass Navigation Header */}
      <header className="sticky top-0 z-30 px-3 sm:px-6 pt-3">
        <div className="max-w-7xl mx-auto liquid-glass rounded-3xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          {/* App Brand & Custom Logo */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-400/30 to-indigo-500/30 border border-white/20 flex items-center justify-center text-2xl shrink-0 overflow-hidden shadow-inner">
              {settings.logoType === 'image' && settings.logoImageBase64 ? (
                <img
                  src={settings.logoImageBase64}
                  alt={settings.appName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{settings.logoEmoji}</span>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold tracking-tight truncate">
                  {settings.appName}
                </h1>
                <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30">
                  by MASIKI
                </span>
              </div>
              <p className="text-xs opacity-70 truncate">{settings.homestaySubtitle}</p>
            </div>
          </div>

          {/* Primary Actions: Cetak Excel, Cetak PDF, Theme Toggle, Kustomisasi */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handleExportExcel}
              title="Cetak / Unduh Excel persis format spreadsheet"
              className="h-10 px-3 sm:px-3.5 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span className="hidden sm:inline">Excel</span>
            </button>

            <button
              type="button"
              onClick={handleExportPdf}
              title="Cetak / Unduh Laporan PDF Rapi"
              className="h-10 px-3 sm:px-3.5 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-400/30 text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95"
            >
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">PDF</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setSettings((prev) => ({
                  ...prev,
                  themeMode: prev.themeMode === 'dark' ? 'light' : 'dark'
                }))
              }
              aria-label="Ganti Tema Gelap / Terang"
              className="w-10 h-10 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center transition-all"
            >
              {settings.themeMode === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-300" />
              ) : (
                <Moon className="w-4 h-4 text-sky-600" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCustomModalOpen(true)}
              aria-label="Pengaturan & Kustomisasi"
              className="h-10 px-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center gap-1.5 text-xs font-semibold transition-all"
            >
              <Settings className="w-4 h-4 text-sky-400" />
              <span className="hidden md:inline">Kustomisasi</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Single-Page Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 space-y-5">
        <DashboardSummary
          summary={summary}
          settings={settings}
          onQuickAdd={handleOpenQuickAdd}
        />

        <LedgerSpreadsheetTable
          entries={entries}
          summary={summary}
          settings={settings}
          onEdit={(entry) => {
            setEditingEntry(entry);
            setIsTxModalOpen(true);
          }}
          onDelete={handleDeleteEntry}
          onOpenNew={() => handleOpenQuickAdd('credit')}
        />
      </main>

      {/* Floating Action Button (Mobile-First Ergonomic Entry) */}
      <button
        type="button"
        onClick={() => handleOpenQuickAdd('credit')}
        className="fixed bottom-5 right-5 z-30 h-14 px-5 rounded-full bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-300 hover:to-blue-400 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-2xl shadow-sky-500/35 transition-transform active:scale-95"
      >
        <Plus className="w-5 h-5 stroke-[2.5]" />
        <span>Catat Transaksi</span>
      </button>

      {/* Footer Signature */}
      <footer className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-2 text-xs opacity-65">
        <p>
          {settings.appName} • Penyimpanan Lokal Browser (Offline-Ready) & Siap Build Native
          Android/iOS
        </p>
        <p className="font-semibold tracking-wide flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          Crafted with precision <span className="text-sky-400 font-bold">by MASIKI</span>
        </p>
      </footer>

      {/* Modals */}
      <TransactionFormModal
        isOpen={isTxModalOpen}
        onClose={() => {
          setIsTxModalOpen(false);
          setEditingEntry(null);
        }}
        onSave={handleSaveEntry}
        editingEntry={editingEntry}
        initialType={txModalDefaultType}
        dropdownItems={dropdownItems}
        onAddDropdownItem={handleAddDropdownItem}
        onDeleteDropdownItem={handleDeleteDropdownItem}
      />

      <CustomizationModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        settings={settings}
        onUpdateSettings={setSettings}
        dropdownItems={dropdownItems}
        onAddDropdownItem={handleAddDropdownItem}
        onDeleteDropdownItem={handleDeleteDropdownItem}
        onResetDropdownDefaults={() => {
          setDropdownItems(DEFAULT_DROPDOWN_ITEMS);
          showToast('Master dropdown dikembalikan ke default homestay');
        }}
        entries={entries}
        onImportBackup={(data) => {
          if (data.settings) setSettings({ ...DEFAULT_APP_SETTINGS, ...data.settings });
          if (data.dropdownItems) setDropdownItems(data.dropdownItems);
          if (data.entries) setEntries(data.entries);
        }}
        onClearAllEntries={() => {
          setEntries([]);
          showToast('Semua data transaksi dikosongkan ke 0');
        }}
      />
    </div>
  );
}

export default App;
