import { useCallback } from "react";

export interface DownloadFile {
	url?: string;
	name?: string;
}

export const useDownloadFile = ({ name, url }: DownloadFile) => {
	return useCallback(async () => {
		try {
			const response = await fetch(url);
			const blob = await response.blob();
			const blobUrl = URL.createObjectURL(blob);

			const downloadInstance = document.createElement("a");
			downloadInstance.href = blobUrl;
			downloadInstance.download = name;
			document.body.appendChild(downloadInstance);
			downloadInstance.click();
			document.body.removeChild(downloadInstance);

			URL.revokeObjectURL(blobUrl);
		} catch (error) {
			console.error("Error al descargar el archivo:", error);
		}
	}, [url, name]);
};
