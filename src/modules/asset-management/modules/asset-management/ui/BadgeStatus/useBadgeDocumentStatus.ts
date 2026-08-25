type DocumentStatus = 'VACIO' | 'VIGENTE' | 'VENCIDO';

interface UseBadgeDocumentStatusProps {
    expirationDate: string | null;
}

export const useBadgeDocumentStatus = ({ expirationDate }: UseBadgeDocumentStatusProps) => {

    const getStatus = (): DocumentStatus => {
        if (!expirationDate) return 'VACIO';
        return new Date(expirationDate) >= new Date() ? 'VIGENTE' : 'VENCIDO';
    };

    const getStyle = (status: DocumentStatus): string => {
        switch (status) {
            case 'VIGENTE':
                return 'bg-green-200 text-green-800';
            case 'VENCIDO':
                return 'bg-red-200 text-red-800';
            case 'VACIO':
            default:
                return 'bg-gray-150 text-gray-500';
        }
    };

    const formatDate = (date: string | null): string => {
        if (!date) return '';
        
        const [year, month, day] = date.split('-').map(Number);
        return new Date(year, month - 1, day).toLocaleDateString('es-PE', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const status = getStatus();

    return {
        status,
        style: getStyle(status),
        formattedDate: formatDate(expirationDate),
    };
};