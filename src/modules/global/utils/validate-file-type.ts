export const validateFileType = (fileName: string, allowedTypes: string[]) => {
	const fileExtension = fileName.split(".").pop();
	if (!fileExtension) return false;
	return allowedTypes.indexOf(fileExtension.toLowerCase()) > -1;
};
