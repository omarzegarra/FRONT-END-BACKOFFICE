export const mimeFromExtension = (filename: string): string => {
	const extension = filename.split('.').pop()?.toLowerCase();
	const mimeMap: Record<string, string> = {
		pdf: 'application/pdf',
		doc: 'application/msword',
		docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
		'default': 'application/octet-stream'
	};
	return mimeMap[extension ?? ''] || mimeMap['default'];
};

export const mimeToExt: Record<string, string> = {
	"application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
	"application/pdf": ".pdf",
	"image/png": ".png",
	"image/jpeg": ".jpg",
	"text/plain": ".txt",
};