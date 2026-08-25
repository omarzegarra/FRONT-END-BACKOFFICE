import { useRef, useState } from 'react';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { toast } from 'react-toastify';
import { generarActa } from '../services/actas-st.service';
import { downloadFile } from '@global/utils/donwloadFile.util';

export const useActasST = () => {
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const setLoader = useLoaderStore((state) => state.setLoader);

    const ACCEPTED_TYPES = [
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];

    const isValidFile = (f: File) =>
        ACCEPTED_TYPES.includes(f.type) ||
        f.name.endsWith('.xls') ||
        f.name.endsWith('.xlsx');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];
        if (!selected) return;
        if (!isValidFile(selected)) {
            toast.error('Solo se permiten archivos Excel (.xls, .xlsx)');
            return;
        }
        setFile(selected);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        const dropped = e.dataTransfer.files?.[0];
        if (!dropped) return;
        if (!isValidFile(dropped)) {
            toast.error('Solo se permiten archivos Excel (.xls, .xlsx)');
            return;
        }
        setFile(dropped);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => setIsDragging(false);

    const handleRemoveFile = () => {
        setFile(null);
        if (inputRef.current) inputRef.current.value = '';
    };

    const handleProcesar = async () => {
        if (!file) {
            toast.error('Debe seleccionar un archivo Excel antes de procesar.');
            return;
        }
        try {
            setLoader(true);
            const response = await generarActa(file);
            const fileName =
                response?.headers?.['content-disposition']
                    ?.split('filename=')?.[1]
                    ?.replace(/\"/g, '') || 'acta-generada.docx';
            await downloadFile(response, fileName);
            toast.success('Acta generada exitosamente.');
            handleRemoveFile();
        } catch {
            toast.error('Ocurrió un error al procesar el acta.');
        } finally {
            setLoader(false);
        }
    };

    return {
        file,
        isDragging,
        inputRef,
        handleFileChange,
        handleDrop,
        handleDragOver,
        handleDragLeave,
        handleRemoveFile,
        handleProcesar,
    };
};
