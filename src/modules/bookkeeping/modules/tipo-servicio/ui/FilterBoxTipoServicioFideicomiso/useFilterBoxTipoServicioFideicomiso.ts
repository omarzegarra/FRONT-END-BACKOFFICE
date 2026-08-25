import { useModal } from "@global/hooks/useModal";
import { yupResolver } from "@hookform/resolvers/yup"
import { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form"
import { ITipoServicio } from "../../interface/tipo-servicio-fideicomiso.interface";
import { filterTipoServicioFideicomisoSchema, FilterTipoServicioFideicomisoSchema } from "../../schema/filter-tipo-servicio-fideicomiso.schema";
import { listTiposServiciosFideicomiso } from "../../service/tipo-servicio-fideicomiso.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { queryClient } from "@global/providers";
import { useQueryParamsTipoServicioStore } from "../../store/useQueryParamsTipoServicioStore";

export const useFilterBoxTipoServicioFideicomiso = () => {

    const {
        control, handleSubmit, formState: { isValid }, reset
    } = useForm<FilterTipoServicioFideicomisoSchema>({
        resolver: yupResolver(filterTipoServicioFideicomisoSchema),
        defaultValues: {
            tipoServicio: ""
        }
    });

    const modalNuevoTipoServicio = useModal();

    const [tipoServicios, setTipoServicios] = useState<ITipoServicio[]>([]);
    const [isFetchingTipoServicio, setIsFetchingTipoServicio] = useState(false);
    const [searchTipoServicio, setSearchTipoServicio] = useState("");

    const setLoader = useLoaderStore((state) => state.setLoader);

    const setBodyRequest = useQueryParamsTipoServicioStore((state) => state.setBodyRequest);

    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchTipoServicio = async () => {
            setLoader(true);
            setIsFetchingTipoServicio(true);
            try {
                const response = await listTiposServiciosFideicomiso("");
                setTipoServicios(response.data?? []);
            } catch (error) {
                console.error("Error fetching tipos de servicios: ", error);
            } finally {
                setLoader(false);
                setIsFetchingTipoServicio(false);
            }
        }
        if (tipoServicios.length === 0) {
            fetchTipoServicio();
        }
    }, []);

    const tipoServicioList = useMemo(() => {
        return tipoServicios.map((emp) => ({
            label: emp.nombre?? "",
            value: emp.id?? ""
        }))
    }, [tipoServicios]);

    const filteredTipoServicio = useMemo(() => {
        if (searchTipoServicio.length < 2) return tipoServicioList;
        const query = searchTipoServicio.toLowerCase();
        return tipoServicioList.filter((item) => item.label.toLowerCase().includes(query));
    }, [searchTipoServicio, tipoServicioList]);

    const handleClean = () => {
        reset();
        setBodyRequest({ tipoServicioVode: "" });
    }

    const handleSearchTipoServicios = useCallback((value: string) => {
        setSearchTipoServicio(value);
    }, []);

    const onSubmit = async (data: FilterTipoServicioFideicomisoSchema) => {
        const id: string = typeof data.tipoServicio === "object"
            ? String((data.tipoServicio as { value: string }).value)
            : String(data.tipoServicio);

        setBodyRequest({ tipoServicioVode: id });
    };

    return {
        modalNuevoTipoServicio,
        handleSubmit: handleSubmit(onSubmit),
        control,
        searchTipoServicio,
        filteredTipoServicio,
        handleSearchTipoServicios,
        isFetchingTipoServicio,
        isValid,
        handleClean,
        tipoServicioList,
        isSubmitting
    }
}