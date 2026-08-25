export const createSelectAdapter = <T extends Record<string, any>>(
	labelKey: keyof T,
	valueKey: keyof T
) => (items: T[]) => items.map(item => ({
	label: String(item[labelKey]),
	value: String(item[valueKey])
}));