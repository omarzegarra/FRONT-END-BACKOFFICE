export const toDayOnePeriod = (periodo: string) => {
    // periodo viene como "MM/YYYY" o "M/YYYY"
    const [month, year] = periodo.split("/");

    const monthNormalized = month.padStart(2, "0");

    return `01/${monthNormalized}/${year}`;
};