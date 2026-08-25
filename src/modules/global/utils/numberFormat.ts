export const formatCurrencyValue = (value: string): string => {
	if (!value) return "";
	if (value.endsWith(".")) return value;

	const clean = value.replace(/[^\d.]/g, "");
	const [integer, decimal] = clean.split(".");
	const formattedInt = integer?.replace(/\B(?=(\d{3})+(?!\d))/g, ",") ?? "";

	if (decimal !== undefined) {
		return `${formattedInt}.${decimal.slice(0, 2)}`;
	}

	return formattedInt;
};
