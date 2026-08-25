

export const formatListFondosAdapter = formatSelectFondosWithCodeAdapter("nomFon", "codFon");

export function formatSelectFondosWithCodeAdapter<T extends Record<string, any>>(
    labelKey: keyof T,
    valueKey: keyof T
) {
    return (items: T[]) => items.map(item => ({
        label: String(item[valueKey]) + " - " + String(item[labelKey]),
        value: String(item[valueKey])
    }));
} 
