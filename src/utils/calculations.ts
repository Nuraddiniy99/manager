import { AppSettings, CalculatedSummary, CurrencyCode, TransactionEntry } from '../types';

export function calculateLedgerSummary(
  entries: TransactionEntry[],
  settings: AppSettings
): CalculatedSummary {
  const totalDebit: Record<CurrencyCode, number> = { EGP: 0, IDR: 0, USD: 0, SAR: 0 };
  const totalCredit: Record<CurrencyCode, number> = { EGP: 0, IDR: 0, USD: 0, SAR: 0 };
  let guestIncomeUsd = 0;

  for (const item of entries) {
    totalDebit.EGP += Number(item.debit.EGP) || 0;
    totalDebit.IDR += Number(item.debit.IDR) || 0;
    totalDebit.USD += Number(item.debit.USD) || 0;
    totalDebit.SAR += Number(item.debit.SAR) || 0;

    totalCredit.EGP += Number(item.credit.EGP) || 0;
    totalCredit.IDR += Number(item.credit.IDR) || 0;
    totalCredit.USD += Number(item.credit.USD) || 0;
    totalCredit.SAR += Number(item.credit.SAR) || 0;

    if (item.isGuestIncome || item.category === 'guest_income') {
      guestIncomeUsd += Number(item.debit.USD) || 0;
    }
  }

  // Tambahkan saldo simpanan SAR khusus jika di-set pada pengaturan (seperti "200 SAR" di bawah 173 Le pada spreadsheet)
  const balanceBeforeShare: Record<CurrencyCode, number> = {
    EGP: totalDebit.EGP - totalCredit.EGP,
    IDR: totalDebit.IDR - totalCredit.IDR,
    USD: totalDebit.USD - totalCredit.USD,
    SAR: totalDebit.SAR - totalCredit.SAR + (Number(settings.openingSarBalance) || 0)
  };

  // Upah pengurus = % x USD pemasukan tamu (default 40%)
  const rate = (Number(settings.managerFeePercent) || 0) / 100;
  const managerFeeAmount = Math.round(guestIncomeUsd * rate * 100) / 100;

  const finalBalance: Record<CurrencyCode, number> = {
    EGP: balanceBeforeShare.EGP,
    IDR: balanceBeforeShare.IDR,
    USD:
      settings.managerFeeBaseCurrency === 'USD'
        ? balanceBeforeShare.USD - managerFeeAmount
        : balanceBeforeShare.USD,
    SAR: balanceBeforeShare.SAR
  };

  return {
    totalDebit,
    totalCredit,
    balanceBeforeShare,
    guestIncomeUsd,
    managerFeeAmount,
    finalBalance,
    entryCount: entries.length
  };
}

export function formatCurrencyValue(value: number, currency: CurrencyCode, showZero = false): string {
  if (!showZero && (!value || value === 0)) return '';
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  switch (currency) {
    case 'EGP':
      return `${sign}${abs.toLocaleString('id-ID', { maximumFractionDigits: 2 })} Le`;
    case 'IDR':
      return `${sign}Rp${abs.toLocaleString('id-ID', { maximumFractionDigits: 0 })}`;
    case 'USD':
      return `${sign}$${abs.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
    case 'SAR':
      return `${sign}${abs.toLocaleString('en-US', { maximumFractionDigits: 2 })} SAR`;
    default:
      return `${sign}${abs}`;
  }
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}
