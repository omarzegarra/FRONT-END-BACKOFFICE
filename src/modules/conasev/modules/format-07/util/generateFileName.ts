export const generateFileName = (data: Record<string, string | Number>) => {
	if (!data.mes) {
		return `A700${data.anio}.txt`;
	}

	return `A7${String(data.mes).padStart(2, '0')}${data.anio}.txt`;
};