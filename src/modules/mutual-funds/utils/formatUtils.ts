export const formatNumber = (value: string) => {
    const numericValue = value.replace(/[^\d]/g, '');

    return numericValue;
};