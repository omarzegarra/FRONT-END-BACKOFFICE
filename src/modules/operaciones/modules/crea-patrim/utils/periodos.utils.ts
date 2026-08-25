interface SelectOption {
    value: string;
    label: string;
}

/**
 * Genera los periodos en formato MM-YYYY.
 * Incluye los 2 años anteriores completos más los meses del año actual hasta el mes en curso.
 */
export const generarPeriodos = (): SelectOption[] => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1; // 1-based
    const startYear = currentYear - 2;

    const periodos: SelectOption[] = [];
    for (let year = startYear; year <= currentYear; year++) {
        const maxMonth = year === currentYear ? currentMonth : 12;
        for (let month = 1; month <= maxMonth; month++) {
            const monthStr = month.toString().padStart(2, '0');
            const periodo = `${monthStr}-${year}`;
            periodos.push({ value: periodo, label: periodo });
        }
    }

    return periodos.reverse();
};
