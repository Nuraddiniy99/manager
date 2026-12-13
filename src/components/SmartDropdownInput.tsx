import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Plus,
  Trash2,
  Search,
  Check,
  Tag,
  Sparkles,
  Edit3
} from 'lucide-react';
import { CurrencyCode, DropdownItem, EntryCategory, TransactionType } from '../types';

interface Props {
  value: string;
  onChange: (val: string) => void;
  onSelectPreset: (item: DropdownItem) => void;
  items: DropdownItem[];
  onAddItem: (item: Omit<DropdownItem, 'id'>) => void;
  onDeleteItem: (id: string) => void;
  currentType: TransactionType;
  currentCurrency: CurrencyCode;
  currentAmount: number;
  isGuestIncome: boolean;
}

export const SmartDropdownInput: React.FC<Props> = ({
  value,
  onChange,
  onSelectPreset,
  items,
  onAddItem,
  onDeleteItem,
  currentType,
  currentCurrency,
  currentAmount,
  isGuestIncome
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [savedFeedback, setSavedFeedback] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredItems = items.filter((item) =>
    item.label.toLowerCase().includes((search || value).toLowerCase())
  );

  const exactMatchExists = items.some(
    (item) => item.label.trim().toLowerCase() === value.trim().toLowerCase()
  );

  const handleSaveCurrentToDropdown = () => {
    const trimmed = value.trim();
    if (!trimmed || exactMatchExists) return;
    const category: EntryCategory = isGuestIncome
      ? 'guest_income'
      : currentType === 'debit'
      ? 'opening_balance'
      : 'operational';

    onAddItem({
      label: trimmed,
      defaultType: currentType,
      defaultCurrency: currentCurrency,
      defaultAmount: currentAmount > 0 ? currentAmount : undefined,
      category,
      isGuestIncome
    });
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 1800);
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider opacity-80 flex items-center gap-1.5">
          <Edit3 className="w-3.5 h-3.5 text-sky-400" />
          Keterangan Transaksi (Pilih Dropdown / Ketik Manual)
        </label>

        {value.trim().length > 0 && !exactMatchExists && (
          <button
            type="button"
            onClick={handleSaveCurrentToDropdown}
            className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-400/30 flex items-center gap-1 transition-all"
            title="Simpan teks manual ini ke daftar dropdown agar next time tinggal klik"
          >
            {savedFeedback ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" /> Tersimpan ke Dropdown
              </>
            ) : (
              <>
                <Plus className="w-3 h-3" /> Simpan ke Dropdown
              </>
            )}
          </button>
        )}
      </div>

      {/* Input Hybrid: Bisa ketik manual langsung ATAU klik tombol dropdown */}
      <div className="relative flex items-center">
        <input
          type="text"
          value={value}
          onFocus={() => {
            setSearch('');
            setOpen(true);
          }}
          onChange={(e) => {
            onChange(e.target.value);
            setSearch(e.target.value);
            if (!open) setOpen(true);
          }}
          placeholder="Ketik manual atau pilih dari daftar preset homestay..."
          className="w-full h-12 pl-4 pr-12 rounded-2xl bg-white/5 border border-white/15 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/25 outline-none text-sm transition-all"
        />

        <button
          type="button"
          onClick={() => {
            setSearch('');
            setOpen((prev) => !prev);
          }}
          aria-label="Buka daftar preset keterangan"
          className="absolute right-2 w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
        >
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {/* Dropdown Popover */}
      {open && (
        <div className="absolute z-40 mt-2 w-full rounded-2xl liquid-glass-elevated border border-white/20 shadow-2xl overflow-hidden animate-in fade-in duration-150">
          <div className="p-2.5 border-b border-white/10 flex items-center gap-2 bg-black/20">
            <Search className="w-4 h-4 opacity-50 shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari cepat item preset..."
              className="w-full bg-transparent text-xs outline-none placeholder:opacity-50"
            />
            <span className="text-[10px] opacity-60 shrink-0 font-mono">
              {filteredItems.length} item
            </span>
          </div>

          <div className="max-h-64 overflow-y-auto divide-y divide-white/5">
            {filteredItems.length === 0 ? (
              <div className="p-4 text-center text-xs opacity-70 space-y-2">
                <p>Tidak ada preset cocok dengan "{search || value}".</p>
                {value.trim() && (
                  <button
                    type="button"
                    onClick={handleSaveCurrentToDropdown}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/20 text-sky-300 border border-sky-400/30 font-semibold"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambahkan "{value.trim()}" ke Dropdown
                  </button>
                )}
              </div>
            ) : (
              filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between px-3.5 py-2.5 hover:bg-white/10 transition-colors group"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectPreset(item);
                      setOpen(false);
                    }}
                    className="flex-1 text-left flex items-center justify-between gap-2 pr-2"
                  >
                    <div>
                      <p className="text-xs sm:text-sm font-medium leading-snug">{item.label}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span
                          className={`text-[10px] px-1.5 py-0.2 rounded font-semibold ${
                            item.defaultType === 'debit'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-rose-500/20 text-rose-300'
                          }`}
                        >
                          {item.defaultType === 'debit' ? 'DEBIT' : 'CREDIT'}
                        </span>
                        <span className="text-[10px] opacity-60 font-mono">
                          {item.defaultCurrency}
                          {item.defaultAmount ? ` • ~${item.defaultAmount}` : ''}
                        </span>
                        {item.isGuestIncome && (
                          <span className="text-[10px] px-1.5 rounded bg-amber-500/20 text-amber-300 flex items-center gap-0.5">
                            <Sparkles className="w-2.5 h-2.5" /> Tamu USD
                          </span>
                        )}
                      </div>
                    </div>
                    <Tag className="w-3.5 h-3.5 opacity-30 group-hover:opacity-80 shrink-0" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteItem(item.id);
                    }}
                    title="Hapus item ini dari daftar dropdown"
                    className="p-1.5 rounded-lg opacity-40 hover:opacity-100 hover:bg-rose-500/20 hover:text-rose-300 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
