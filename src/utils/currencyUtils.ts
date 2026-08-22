export interface CurrencyOption {
  code: string;
  symbol: string;
  name: string;
  flag: string;
}

export const GLOBAL_CURRENCIES: CurrencyOption[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar ($)', flag: '🇺🇸' },
  { code: 'GBP', symbol: '£', name: 'British Pound (£)', flag: '🇬🇧' },
  { code: 'EUR', symbol: '€', name: 'Euro (€)', flag: '🇪🇺' },
  { code: 'NGN', symbol: '₦', name: 'Nigerian Naira (₦)', flag: '🇳🇬' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee (₹)', flag: '🇮🇳' },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand (R)', flag: '🇿🇦' },
  { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling (KSh)', flag: '🇰🇪' },
  { code: 'GHS', symbol: 'GH₵', name: 'Ghanaian Cedi (GH₵)', flag: '🇬🇭' },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar (CA$)', flag: '🇨🇦' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar (A$)', flag: '🇦🇺' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen (¥)', flag: '🇯🇵' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan (¥)', flag: '🇨🇳' },
  { code: 'KRW', symbol: '₩', name: 'South Korean Won (₩)', flag: '🇰🇷' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar (S$)', flag: '🇸🇬' },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real (R$)', flag: '🇧🇷' },
  { code: 'EGP', symbol: 'E£', name: 'Egyptian Pound (E£)', flag: '🇪🇬' },
  { code: 'AED', symbol: 'AED', name: 'UAE Dirham (AED)', flag: '🇦🇪' },
  { code: 'SAR', symbol: 'SAR', name: 'Saudi Riyal (SAR)', flag: '🇸🇦' },
  { code: 'MXN', symbol: 'MX$', name: 'Mexican Peso (MX$)', flag: '🇲🇽' },
  { code: 'PHP', symbol: '₱', name: 'Philippine Peso (₱)', flag: '🇵🇭' }
];

export function formatCurrency(amount: number | undefined | null, symbol: string = '$'): string {
  const safeAmount = typeof amount === 'number' && !isNaN(amount) ? amount : 0;
  const formattedVal = Math.abs(safeAmount).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return safeAmount < 0 ? `-${symbol}${formattedVal}` : `${symbol}${formattedVal}`;
}
