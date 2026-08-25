import { yupResolver } from "@hookform/resolvers/yup"
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fileKeys } from "modules/customer-registration/registration-card/natural-person/modules/statement-source-funds/const";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form"
import { sherPointSchema, SherPointSchemaType } from "../../schema/sherpoint.schema";
import { obtenerTipoDocumentos } from "../../service/mantenimiento-fideicomiso.service";
import { ITipoDocumento } from "modules/bookkeeping/modules/operaciones-fideicomiso/interface/operaciones-fideicomiso.interface";

export const useModalSubirSherPointMantenimientoFideicomiso = (
    onClose?: () => void,
    companyCode?: number,
    open?: boolean
) => {

    const { control, handleSubmit, reset, formState: { isValid }} = useForm<SherPointSchemaType>({
        resolver: yupResolver(sherPointSchema),
        mode: "onChange",
        defaultValues: {
            tipoArchivo: "",
            descripcion: ""
        }
    });

    const queryClient = useQueryClient();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const MAX_FILES = 5;

    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

    const [tipoDocumento, setTipoDocumento] = useState<ITipoDocumento[]>([]);
    const [isFetchingTipoDocumento, setIsFetchingTipoDocumento] = useState(false);
    const [searchTipoDocumento, setSearchTipoDocumento] = useState("");

    const fileKey = (f: File) => `${f.name}-${f.size}-${f.lastModified}`;

    const onSubmit = async (data: SherPointSchemaType) => {}

    const addFiles = (incoming: File[]) => {
        const pdfs = incoming.filter(f => f.type === "application/pdf");

        setSelectedFiles(prev => {
            const map = new Map(prev.map(f => [fileKey(f), f]));
            pdfs.forEach(f => map.set(fileKey(f), f));
            return Array.from(map.values()).slice(0, MAX_FILES);
        });
    };

    const { data: tipoDocumentList = [], isFetching: isFetchingTipoDocumentList } = useQuery({
        queryKey: ["get-tipo-documento"],
        queryFn: async () => {
            const response = await obtenerTipoDocumentos();
            return response.lista?? [];
        },
        enabled: !!open,
        initialData: []
    });

    useEffect(() => {
        const fetchTipoDocumento = async () => {
            setIsFetchingTipoDocumento(true);
            try {
                const response = await obtenerTipoDocumentos();
                setTipoDocumento(response.lista?? []);
            } catch (error) {
                console.error("Error fetchinf tipo documento: ", error);
                setTipoDocumento([]);
            } finally {
                setIsFetchingTipoDocumento(false);
            }
        };
        if (open && fetchTipoDocumento.length === 0) {
            fetchTipoDocumento();
        }
    }, [open]);

    const tipoDocumentoList = useMemo(() => {
        return tipoDocumento.map((emp) => ({
            label: emp.deslar?? "",
            value: emp.id.codtab?? ""
        }));
    }, [tipoDocumento]);

    const filteredTipoDocumento = useMemo(() => {
        if (searchTipoDocumento.length < 2) return tipoDocumentoList;
        const query = searchTipoDocumento.toLowerCase();
        return tipoDocumentoList.filter((item) => item.label.toLowerCase().includes(query));
    }, [searchTipoDocumento, tipoDocumentoList]);

    const handleSearchTipoDocumento = useCallback((value: string) => {
        setSearchTipoDocumento(value);
    }, [])

    return {
        handleSubmit: handleSubmit(onSubmit),
        control,
        setSelectedFiles,
        selectedFiles,
        isValid,
        isSubmitting,

        searchTipoDocumento,
        filteredTipoDocumento,
        tipoDocumentoList,
        handleSearchTipoDocumento,
        isFetchingTipoDocumento
    }

}