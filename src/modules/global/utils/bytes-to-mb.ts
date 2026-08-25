export const bytesToMb = (bytes: number) => {
	const bytesInMB = 1024 * 1024;
	return `${bytes / bytesInMB} MB`;
};
