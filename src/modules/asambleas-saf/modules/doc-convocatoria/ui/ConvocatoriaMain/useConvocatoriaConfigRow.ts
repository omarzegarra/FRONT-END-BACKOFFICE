import { useDownloadDocConvocatoria } from "../../hooks/useDownloadDocConvocatoria";


export const useConvocatoriaConfigRow = () => {

    const { mutateAsyncDownload } = useDownloadDocConvocatoria();

    const handleDownloadDocument = (fileName: string) => {
        mutateAsyncDownload(fileName)
    }

    return {
        handleDownloadDocument
    }
}