export interface FileStatus {
	completed?: boolean;
	progress?: number;
}

export type FilesType = "pdf" | "all" | "xlsx" | "docx" | "pdf,docx" | "source-funds" | "public-funds-visual" | "image";