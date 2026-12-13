import React, { useState } from 'react';
import {
  X,
  Palette,
  Image as ImageIcon,
  ListChecks,
  Sliders,
  Plus,
  Trash2,
  RotateCcw,
  Upload,
  Check,
  Download,
  FileUp
} from 'lucide-react';
import {
  AppSettings,
  CurrencyCode,
  DropdownItem,
  EntryCategory,
  TransactionEntry,
  TransactionType
} from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (next: AppSettings) => void;
  dropdownItems: DropdownItem[];
  onAddDropdownItem: (item: Omit<DropdownItem, 'id'>) => void;
  onDeleteDropdownItem: (id: string) => void;
  onResetDropdownDefaults: () => void;
  entries: TransactionEntry[];
  onImportBackup: (data: {
    settings?: AppSettings;
    dropdownItems?: DropdownItem[];
    entries?: TransactionEntry[];
  }) => void;
  onClearAllEntries: () => void;
}

export const CustomizationModal: React.FC<Props> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  dropdownItems,
  onAddDropdownItem,
  onDeleteDropdownItem,
  onResetDropdownDefaults,
  entries,
  onImportBackup,
  onClearAllEntries
}) => {
  const [activeTab, setActiveTab] = useState<'branding' | 'dropdowns' | 'formula' | 'backup'>(
    'branding'
  );

  // State tambah preset dropdown baru
  const [newLabel, setNewLabel] = useState('');
  const [newType, setNewType] = useState<TransactionType>('credit');
  const [newCurrency, setNewCurrency] = useState<CurrencyCode>('EGP');
  const [newAmount, setNewAmount] = useState('');
  const [newIsGuest, setNewIsGuest] = useState(false);

  if (!isOpen) return null;

  const emojiChoices = ['🏛️', '🏠', '🕌', '🌴', '💎', '🧭', '✨', '🏨', '💼', '📊'];

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateSettings({
          ...settings,
          logoType: 'image',
          logoImageBase64: reader.result
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddPreset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) return;
    const cat: EntryCategory = newIsGuest
      ? 'guest_income'
      : newType === 'debit'
      ? 'opening_balance'
      : 'operational';

    onAddDropdownItem({
      label: newLabel.trim(),
      defaultType: newType,
      defaultCurrency: newCurrency,
      defaultAmount: parseFloat(newAmount) || undefined,
      category: cat,
      isGuestIncome: newType === 'debit' && newCurrency === 'USD' ? newIsGuest : false
    });
    setNewLabel('');
    setNewAmount('');
    setNewIsGuest(false);
  };

  const handleExportJsonBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      generator: 'Homestay Ledger by MASIKI',
      settings,
      dropdownItems,
      entries
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Backup_HomestayLedger_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJsonBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        onImportBackup(parsed);
        alert('Data backup berhasil dipulihkan!');
      } catch {
        alert('Format file JSON backup tidak valid.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-2xl liquid-glass-elevated rounded-t-3xl sm:rounded-3xl border border-white/20 p-5 sm:p-6 shadow-2xl max-h-[92dvh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
          <div>
            <h2 className="text-lg font-bold">Kustomisasi Aplikasi & Master Dropdown</h2>
            <p className="text-xs opacity-70">
              Ubah identitas aplikasi, tema Liquid Glass, rumus bagi hasil, & item dropdown
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-4 gap-1.5 p-1 rounded-2xl bg-black/25 border border-white/10 my-4 shrink-0 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('branding')}
            className={`py-2 px-2 rounded-xl font-semibold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'branding' ? 'bg-sky-500 text-slate-950' : 'opacity-75 hover:opacity-100'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Identitas & Tema</span>
            <span className="sm:hidden">Tema</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('dropdowns')}
            className={`py-2 px-2 rounded-xl font-semibold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'dropdowns' ? 'bg-sky-500 text-slate-950' : 'opacity-75 hover:opacity-100'
            }`}
          >
            <ListChecks className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Master Dropdown</span>
            <span className="sm:hidden">Dropdown</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('formula')}
            className={`py-2 px-2 rounded-xl font-semibold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'formula' ? 'bg-sky-500 text-slate-950' : 'opacity-75 hover:opacity-100'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Rumus & Saldo</span>
            <span className="sm:hidden">Rumus</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('backup')}
            className={`py-2 px-2 rounded-xl font-semibold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'backup' ? 'bg-sky-500 text-slate-950' : 'opacity-75 hover:opacity-100'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Backup</span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 pr-1 space-y-5">
          {activeTab === 'branding' && (
            <div className="space-y-4">
              {/* Custom App Name & Subtitle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold opacity-80 block mb-1">
                    Nama Aplikasi / Homestay
                  </label>
                  <input
                    type="text"
                    value={settings.appName}
                    onChange={(e) => onUpdateSettings({ ...settings, appName: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-2xl bg-white/5 border border-white/15 focus:border-sky-400 outline-none text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold opacity-80 block mb-1">
                    Subjudul / Keterangan Cabang
                  </label>
                  <input
                    type="text"
                    value={settings.homestaySubtitle}
                    onChange={(e) =>
                      onUpdateSettings({ ...settings, homestaySubtitle: e.target.value })
                    }
                    className="w-full h-11 px-3.5 rounded-2xl bg-white/5 border border-white/15 focus:border-sky-400 outline-none text-sm"
                  />
                </div>
              </div>

              {/* Custom App Icon / Logo */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider opacity-80 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-sky-400" />
                    Custom Logo / Icon Aplikasi
                  </span>
                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-400/30 text-xs font-semibold">
                    <Upload className="w-3.5 h-3.5" />
                    Upload Gambar Logo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {emojiChoices.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() =>
                        onUpdateSettings({ ...settings, logoType: 'emoji', logoEmoji: em })
                      }
                      className={`w-10 h-10 rounded-xl text-lg flex items-center justify-center border transition-all ${
                        settings.logoType === 'emoji' && settings.logoEmoji === em
                          ? 'bg-sky-500/30 border-sky-400 scale-105'
                          : 'bg-white/5 border-white/10 hover:bg-white/15'
                      }`}
                    >
                      {em}
                    </button>
                  ))}
                </div>
              </div>

              {/* Multi-Theme & Liquid Glass Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <label className="text-xs font-semibold opacity-80 block mb-2">
                    Mode Tampilan (Default Gelap)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateSettings({ ...settings, themeMode: 'dark' })}
                      className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                        settings.themeMode === 'dark'
                          ? 'bg-slate-900 text-sky-300 border-sky-400'
                          : 'bg-white/5 border-white/10 opacity-70'
                      }`}
                    >
                      🌙 Gelap (Dark)
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateSettings({ ...settings, themeMode: 'light' })}
                      className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                        settings.themeMode === 'light'
                          ? 'bg-white text-slate-900 border-sky-500'
                          : 'bg-white/5 border-white/10 opacity-70'
                      }`}
                    >
                      ☀️ Terang (Light)
                    </button>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <label className="text-xs font-semibold opacity-80 block mb-2">
                    Intensitas Liquid Glass
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['subtle', 'balanced', 'vivid'] as const).map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => onUpdateSettings({ ...settings, glassIntensity: level })}
                        className={`py-2 rounded-xl text-xs font-semibold capitalize border transition-all ${
                          settings.glassIntensity === level
                            ? 'bg-sky-500/25 text-sky-300 border-sky-400'
                            : 'bg-white/5 border-white/10 opacity-70'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Nuansa Warna Ambient */}
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                <label className="text-xs font-semibold opacity-80 block mb-2">
                  Nuansa Warna Ambient Liquid Glass
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'liquid-ocean', label: 'Liquid Ocean', dot: 'bg-sky-400' },
                    { id: 'aurora-emerald', label: 'Aurora Emerald', dot: 'bg-emerald-400' },
                    { id: 'graphite-silver', label: 'Graphite Violet', dot: 'bg-violet-400' },
                    { id: 'warm-sand', label: 'Cairo Sand', dot: 'bg-amber-400' }
                  ].map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        onUpdateSettings({
                          ...settings,
                          accentPreset: preset.id as AppSettings['accentPreset']
                        })
                      }
                      className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
                        settings.accentPreset === preset.id
                          ? 'bg-white/15 border-sky-400'
                          : 'bg-white/5 border-white/10 opacity-75'
                      }`}
                    >
                      <span className={`w-3 h-3 rounded-full ${preset.dot}`} />
                      <span className="truncate">{preset.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'dropdowns' && (
            <div className="space-y-4">
              {/* Form Tambah Item Dropdown */}
              <form
                onSubmit={handleAddPreset}
                className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                    + Tambah Item Baru ke Dropdown
                  </span>
                  <button
                    type="button"
                    onClick={onResetDropdownDefaults}
                    className="text-[11px] opacity-75 hover:opacity-100 flex items-center gap-1 underline"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset Default Homestay
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <input
                    type="text"
                    required
                    value={newLabel}
                    onChange={(e) => setNewLabel(e.target.value)}
                    placeholder="Nama item (misal: Beli Galon Air / PP Bandara)"
                    className="sm:col-span-5 h-10 px-3 rounded-xl bg-black/25 border border-white/15 text-xs outline-none"
                  />
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as TransactionType)}
                    className="sm:col-span-3 h-10 px-2.5 rounded-xl bg-slate-900 border border-white/15 text-xs outline-none"
                  >
                    <option value="credit">Credit (Keluar)</option>
                    <option value="debit">Debit (Masuk)</option>
                  </select>
                  <select
                    value={newCurrency}
                    onChange={(e) => setNewCurrency(e.target.value as CurrencyCode)}
                    className="sm:col-span-2 h-10 px-2.5 rounded-xl bg-slate-900 border border-white/15 text-xs outline-none"
                  >
                    <option value="EGP">EGP</option>
                    <option value="USD">USD</option>
                    <option value="IDR">IDR</option>
                    <option value="SAR">SAR</option>
                  </select>
                  <input
                    type="number"
                    step="any"
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    placeholder="Nominal"
                    className="sm:col-span-2 h-10 px-2.5 rounded-xl bg-black/25 border border-white/15 text-xs font-mono outline-none"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-xs opacity-80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newIsGuest}
                      onChange={(e) => setNewIsGuest(e.target.checked)}
                      className="rounded accent-amber-400"
                    />
                    Tandai sebagai Pemasukan Tamu USD (Basis Upah Pengurus)
                  </label>

                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah
                  </button>
                </div>
              </form>

              {/* Daftar Item Dropdown Saat Ini */}
              <div className="space-y-1.5">
                <p className="text-xs font-semibold opacity-75">
                  Daftar Item Dropdown Aktif ({dropdownItems.length} item):
                </p>
                <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-black/15 max-h-60 overflow-y-auto">
                  {dropdownItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between px-3.5 py-2 text-xs"
                    >
                      <div>
                        <span className="font-medium">{item.label}</span>
                        <span className="ml-2 text-[10px] opacity-60 font-mono">
                          [{item.defaultType.toUpperCase()} • {item.defaultCurrency}
                          {item.defaultAmount ? ` ${item.defaultAmount}` : ''}]
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteDropdownItem(item.id)}
                        className="p-1.5 rounded-lg hover:bg-rose-500/20 text-rose-300 transition-colors"
                        title="Hapus dari dropdown"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'formula' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold opacity-80 block mb-1">
                    Persentase Upah Pengurus (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    value={settings.managerFeePercent}
                    onChange={(e) =>
                      onUpdateSettings({
                        ...settings,
                        managerFeePercent: parseFloat(e.target.value) || 0
                      })
                    }
                    className="w-full h-11 px-3.5 rounded-2xl bg-white/5 border border-white/15 font-mono text-sm outline-none"
                  />
                  <p className="text-[11px] opacity-60 mt-1">
                    Default: 40% dari total Pemasukan Tamu USD
                  </p>
                </div>

                <div>
                  <label className="text-xs font-semibold opacity-80 block mb-1">
                    Saldo Titipan / Cadangan SAR (Riyal)
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={settings.openingSarBalance}
                    onChange={(e) =>
                      onUpdateSettings({
                        ...settings,
                        openingSarBalance: parseFloat(e.target.value) || 0
                      })
                    }
                    className="w-full h-11 px-3.5 rounded-2xl bg-white/5 border border-white/15 font-mono text-sm outline-none"
                  />
                  <p className="text-[11px] opacity-60 mt-1">
                    Ditampilkan di kotak oranye bawah saldo EGP (Default: 200 SAR)
                  </p>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold opacity-80 block mb-1">
                  Label Periode Laporan Cetak
                </label>
                <input
                  type="text"
                  value={settings.periodLabel}
                  onChange={(e) => onUpdateSettings({ ...settings, periodLabel: e.target.value })}
                  placeholder="Contoh: November 2025 - Februari 2026"
                  className="w-full h-11 px-3.5 rounded-2xl bg-white/5 border border-white/15 text-sm outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'backup' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <h3 className="text-sm font-bold">Penyimpanan Lokal Browser & Cadangan JSON</h3>
                <p className="text-xs opacity-75 leading-relaxed">
                  Seluruh transaksi, pengaturan tema, logo, dan item dropdown otomatis tersimpan di
                  browser perangkat Anda (LocalStorage). Gunakan fitur Backup JSON di bawah untuk
                  memindahkan data antar HP/Laptop.
                </p>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleExportJsonBackup}
                    className="px-4 py-2.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-400/30 text-xs font-semibold flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Unduh File Backup (.JSON)
                  </button>

                  <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 text-xs font-semibold flex items-center gap-2">
                    <FileUp className="w-4 h-4" />
                    Pulihkan dari Backup (.JSON)
                    <input
                      type="file"
                      accept=".json,application/json"
                      onChange={handleImportJsonBackup}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs font-bold text-rose-300">Kosongkan Semua Transaksi</h4>
                  <p className="text-[11px] opacity-75">
                    Menghapus seluruh baris transaksi menjadi 0 (item dropdown tetap aman)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        'Yakin ingin menghapus semua transaksi keuangan menjadi 0? Daftar preset dropdown tetap tersimpan.'
                      )
                    ) {
                      onClearAllEntries();
                    }
                  }}
                  className="px-3.5 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-xs font-bold shrink-0"
                >
                  Reset 0 Data
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 mt-4 border-t border-white/10 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            Selesai & Terapkan
          </button>
        </div>
      </div>
    </div>
  );
};
