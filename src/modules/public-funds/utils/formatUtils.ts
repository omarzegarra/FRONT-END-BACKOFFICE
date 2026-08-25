export const formatNumber = (value: string) => {
    const numericValue = value.replace(/[^\d]/g, '');

    return numericValue;
};

export const formatNumberSigns = (value: string) => {
    const numericValue = value.replace(/[^\d.]/g, '');
    const [integerPart, decimalPart] = numericValue.split('.');
    const formattedIntegerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    let formattedValue = formattedIntegerPart;
    if (decimalPart !== undefined) {
        if (decimalPart.length > 4) {
            formattedValue += '.' + decimalPart.slice(0,4)
        } else {
            formattedValue += '.' + decimalPart;
        }
    }

    return formattedValue;
};

export const unFormattedStringToNumber = (value: string): number => {
    let finalValue = !!value ? value : ""; 
    const numericValue = Number(String(finalValue).replace(/,/g, ''));

    return numericValue;
};

export const formatDecimalNumber = (value: string, decimals: number) => {
    const numericValue = value.replace(/[^\d.]/g, '');
    const [integerPart, decimalPart] = numericValue.split('.');
    const formattedIntegerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    let rawDecimal = decimalPart ?? '';
    if (rawDecimal.length > decimals) {
        rawDecimal = rawDecimal.slice(0, decimals);
    } else {
        rawDecimal = rawDecimal.padEnd(decimals, '0');
    }

    return formattedIntegerPart + '.' + rawDecimal;
};

export const formatCurrencyInput = (value: number | string): string => {
    const num = typeof value === 'string' ? parseFloat(value.replace(/,/g, '')) : value;
    if (isNaN(num)) return formatNumberSigns('0.00');
    const rounded = (Math.round((num + Number.EPSILON) * 100) / 100).toFixed(2);
    return formatNumberSigns(rounded);
};

export const isEmptyValue = (value: any) : boolean => {
    return value === null ||
        value === undefined ||
        value === '' ||
        Number(value) === 0;
}

export const customRound = (num: number, decimals: number): number => {
  const factor = Math.pow(10, decimals);
  return Math.round((num + Number.EPSILON) * factor) / factor;
};

export const formatDateString = (date: string) => {
  const [year, month, day] = date.split("-");
  return `${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`;
};