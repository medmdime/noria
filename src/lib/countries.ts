import countries from 'world-countries';

export type Country = {
  code: string;
  name: string;
  flag: string;
};

export const getCountries = (): Country[] => {
  return countries
    .map((country) => ({
      code: country.cca2,
      name: country.name.common,
      flag: country.flag,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
};

export const getCurrencies = (): { code: string; name: string; symbol: string }[] => {
  const currencyMap = new Map<string, { code: string; name: string; symbol: string }>();

  countries.forEach((country) => {
    if (country.currencies) {
      Object.entries(country.currencies).forEach(([code, currency]) => {
        if (!currencyMap.has(code)) {
          currencyMap.set(code, {
            code,
            name: currency.name,
            symbol: currency.symbol || code,
          });
        }
      });
    }
  });

  return Array.from(currencyMap.values()).sort((a, b) => a.code.localeCompare(b.code));
};

export const popularCurrencies = [
  'USD',
  'EUR',
  'GBP',
  'JPY',
  'CHF',
  'CAD',
  'AUD',
  'CNY',
];
