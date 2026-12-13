import React, { useState, useEffect } from 'react';
import { X, Check, Calendar, Coins, Sparkles, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import {
  CurrencyCode,
  DropdownItem,
  EntryCategory,
  TransactionEntry,
  TransactionType
} from '../types';
import { SmartDropdownInput } from './SmartDropdownInput';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (entry: Omit<TransactionEntry, 'id' | 'createdAt'>, editingId?: string) => void;
  editingEntry?: TransactionEntry | null;
  initialType?: TransactionType;
  dropdownItems: DropdownItem[];
  onAddDropdownItem: (item: Omit<DropdownItem, 'id'>) => void;
  onDeleteDropdownItem: (id: string) => void;
}

export const TransactionFormModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onSave,
  editingEntry,
  initialType = 'credit',
  dropdownItems,
  onAddDropdownItem,
  onDeleteDropdownItem
}) => {
  const todayIso = new Date().toISOString().slice(0, 10);

  const [date, setDate] = useState(todayIso);
  const [description, setDescription] = useState('');
  const [txType, setTxType] = useState<TransactionType>(initialType);
  const [currency, setCurrency] = useState<CurrencyCode>('EGP');
  const [amount, setAmount] = useState<string>('');
  const [category, setCategory] = useState<EntryCategory>('operational');
  const [isGuestIncome, setIsGuestIncome] = useState(false);

  useEffect(() => {
    if (editingEntry) {
      setDate(editingEntry.date);
      setDescription(editingEntry.description);
      setCategory(editingEntry.category);
      setIsGuestIncome(Boolean(editingEntry.isGuestIncome));

      // Detect active type & currency
      const currencies: CurrencyCode[] = ['EGP', 'IDR', 'USD', 'SAR'];
      let found = false;
      for (const c of currencies) {
        if (editingEntry.debit[c] > 0) {
          setTxType('debit');
          setCurrency(c);
          setAmount(String(editingEntry.debit[c]));
          found = true;
          break;
        }
        if (editingEntry.credit[c] > 0) {
          setTxType('credit');
          setCurrency(c);
          setAmount(String(editingEntry.credit[c]));
          found = true;
          break;
        }
      }
      if (!found) {
        setTxType('credit');
        setCurrency('EGP');
        setAmount('');
      }
    } else {
      setDate(todayIso);
      setDescription('');
      setTxType(initialType);
      setCurrency(initialType === 'debit' ? 'USD' : 'EGP');
      setAmount('');
      setCategory(initialType === 'debit' ? 'guest_income' : 'operational');
      setIsGuestIncome(initialType === 'debit');
    }
  }, [editingEntry, initialType, isOpen, todayIso]);

  if (!isOpen) return null;

  const handleSelectPreset = (item: DropdownItem) => {
    setDescription(item.label);
    setTxType(item.defaultType);
    setCurrency(item.defaultCurrency);
    setCategory(item.category);
    setIsGuestIncome(Boolean(item.isGuestIncome));
    if (item.defaultAmount && (!amount || Number(amount) === 0)) {
      setAmount(String(item.defaultAmount));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount.replace(/,/g, '.')) || 0;
    if (!description.trim()) return;

    const debit = { EGP: 0, IDR: 0, USD: 0, SAR: 0 };
    const credit = { EGP: 0, IDR: 0, USD: 0, SAR: 0 };

    if (txType === 'debit') {
      debit[currency] = numericAmount;
    } else {
      credit[currency] = numericAmount;
    }

    onSave(
      {
        date,
        description: description.trim(),
        category,
        isGuestIncome: txType === 'debit' && currency === 'USD' ? isGuestIncome : false,
        debit,
        credit
      },
      editingEntry?.id
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-xl liquid-glass-elevated rounded-t-3xl sm:rounded-3xl border border-white/20 p-5 sm:p-6 shadow-2xl max-h-[92dvh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div>
            <h2 className="text-lg font-bold">
              {editingEntry ? 'Edit Transaksi Keuangan' : 'Catat Transaksi Baru'}
            </h2>
            <p className="text-xs opacity-70">
              Pilih preset dropdown atau ketik manual untuk efisiensi input
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* Type Switcher: Debit vs Credit */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-black/25 border border-white/10">
            <button
              type="button"
              onClick={() => setTxType('debit')}
              className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                txType === 'debit'
                  ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <ArrowUpCircle className="w-4 h-4" />
              DEBIT (Pemasukan / Saldo)
            </button>
            <button
              type="button"
              onClick={() => {
                setTxType('credit');
                setIsGuestIncome(false);
              }}
              className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                txType === 'credit'
                  ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/25'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <ArrowDownCircle className="w-4 h-4" />
              CREDIT (Pengeluaran)
            </button>
          </div>

          {/* Smart Hybrid Dropdown + Manual Input */}
          <SmartDropdownInput
            value={description}
            onChange={setDescription}
            onSelectPreset={handleSelectPreset}
            items={dropdownItems}
            onAddItem={onAddDropdownItem}
            onDeleteItem={onDeleteDropdownItem}
            currentType={txType}
            currentCurrency={currency}
            currentAmount={parseFloat(amount) || 0}
            isGuestIncome={isGuestIncome}
          />

          {/* Date & Currency & Nominal */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider opacity-80 flex items-center gap-1.5 mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-sky-400" />
                Tanggal
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full h-12 px-3.5 rounded-2xl bg-white/5 border border-white/15 focus:border-sky-400 outline-none text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider opacity-80 flex items-center gap-1.5 mb-1.5">
                <Coins className="w-3.5 h-3.5 text-sky-400" />
                Mata Uang
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="w-full h-12 px-3.5 rounded-2xl bg-slate-900/90 border border-white/15 focus:border-sky-400 outline-none text-sm font-semibold"
              >
                <option value="EGP">EGP (Le - Pound Mesir)</option>
                <option value="USD">USD ($ - Dolar AS)</option>
                <option value="IDR">IDR (Rp - Rupiah)</option>
                <option value="SAR">SAR (Riyal Saudi)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1.5 block">
                Nominal ({currency})
              </label>
              <input
                type="number"
                step="any"
                min="0"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                className="w-full h-12 px-3.5 rounded-2xl bg-white/5 border border-white/15 focus:border-sky-400 outline-none text-base font-mono font-bold"
              />
            </div>
          </div>

          {/* Toggle Basis Bagi Hasil Pengurus (khusus Pemasukan USD Tamu) */}
          {txType === 'debit' && currency === 'USD' && (
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-amber-500/10 border border-amber-400/25 cursor-pointer">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-amber-200">
                    Hitung sebagai Pemasukan Tamu (Basis Upah Pengurus)
                  </p>
                  <p className="text-[11px] opacity-75">
                    Otomatis dikalikan persentase bagi hasil pengurus di baris rekap akhir
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={isGuestIncome}
                onChange={(e) => setIsGuestIncome(e.target.checked)}
                className="w-5 h-5 rounded accent-amber-400"
              />
            </label>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 text-sm font-medium transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-lg shadow-sky-500/25 transition-all active:scale-95"
            >
              <Check className="w-4 h-4" />
              {editingEntry ? 'Simpan Perubahan' : 'Tambahkan ke Tabel'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
