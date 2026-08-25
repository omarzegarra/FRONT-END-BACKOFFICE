export const formatDateToDDMMYYYY = (dateString: string): string => {
    if (!dateString) return '';
    
    try {
        // Si la fecha viene en formato YYYY-MM-DD, convertir a DD/MM/YYYY
        if (dateString.includes('-')) {
            const [year, month, day] = dateString.split('-');
            return `${day.padStart(2, '0')}/${month.padStart(2, '0')}/${year}`;
        }
        
        // Si ya viene en formato DD/MM/YYYY, devolverla como está
        if (dateString.includes('/')) {
            return dateString;
        }
        
        return dateString;
    } catch (error) {
        console.error('Error formatting date:', error);
        return dateString;
    }
};

export const formatCurrencyValue = (value: string | number, currencySymbol: string): string => {
    if (!value || value === '') return '';
    
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    
    if (isNaN(numValue)) return value.toString();
    
    // Formatear con separadores de miles y 2 decimales
    const formatted = new Intl.NumberFormat('es-PE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(numValue);
    
    return `${currencySymbol} ${formatted}`;
};