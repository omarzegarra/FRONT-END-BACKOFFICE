export const getCurrentPeriod = (): string => {
	const now = new Date();
	const mm = String(now.getMonth() + 1).padStart(2, "0");
	const yyyy = now.getFullYear();
	return `${mm}-${yyyy}`;
};
