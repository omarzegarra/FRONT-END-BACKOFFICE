import { useModal } from "@global/hooks/useModal";
import { yupResolver } from "@hookform/resolvers/yup";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { filterMantenimientoFideicomisoSchema, FilterMantenimientoFideicomisoSchema } from "../../schema/filter-mantenimiento-fideicomiso.schema";
import { useQueryParamsMantenimientoStore } from "../../store/useQueryParamsMantenimientoStore";
import { getEmpresasList } from "modules/bookkeeping/modules/preficha/service/preficha-fideicomiso.service";
import { IEmpresa } from "modules/bookkeeping/modules/preficha/interface/pre-cliente-request.interface";

export const useFilterBoxMantenimientoFideicomiso = () => {

    const {
        control, handleSubmit, formState: { isValid }, reset
    } = useForm<FilterMantenimientoFideicomisoSchema>({
        resolver: yupResolver(filterMantenimientoFideicomisoSchema),
        defaultValues: {
            companyCode: ""
        }
    });

    const usuariosModalMethods = useModal();
    const validadoresModalMethods = useModal();
    const subirSherPointModalMethods = useModal();
    const subirArchivoModalMethods = useModal();

    const setBodyRequest = useQueryParamsMantenimientoStore((state) => state.setBodyRequest);
    const setUrlParams = useQueryParamsMantenimientoStore((state) => state.setUrlParams);

    const [searchTerm, setSearchTerm] = useState("");

    const [isFetchingFideicomiso, setIsFetchingFideicomiso] = useState(false);
    const [empresas, setEmpresas] = useState<IEmpresa[]>([]);
    const [searchFideicomiso, setSearchFideicomiso] = useState("");

    const onSubmit = (data: FilterMantenimientoFideicomisoSchema) => {
        const companyCode = data.companyCode && typeof data.companyCode === "object"? (data.companyCode as { value: number }).value: data.companyCode ?? null;
        setBodyRequest({
            companyCode: String(companyCode)
        });
    };

    const handleClean = () => {
        reset();
        setSearchTerm("");
        setSearchFideicomiso("");
        setBodyRequest({
            companyCode: ""
        });
        setUrlParams({
            page: 1,
            size: 5
        });
    };

    const handleSearchCompanies = (term: string) => {
        setSearchTerm(term);
    };

        useEffect(() => {
            const fetchEmpresas = async () => {
                setIsFetchingFideicomiso(true);
                try {
                    const response = await getEmpresasList();
                    setEmpresas(response.lista ?? []);
                } catch (error) {
                    console.error("Error fetching empresas: ", error);
                    setEmpresas([]);
                } finally {
                    setIsFetchingFideicomiso(false);
                }
            };

            fetchEmpresas();
        }, []);
    
        const fideicomisoList = useMemo(() => {
        return empresas.map((emp) => {
            const numeroPatrimonio = (emp.libreria ?? "")
                .replace(/\D/g, "")
                .padStart(3, "0")
                .slice(-3);

            return {
                label: numeroPatrimonio? `${numeroPatrimonio} - ${emp.nomemp ?? ""}`: emp.nomemp ?? "",
                value: emp.codemp ?? ""
            };
        });
    }, [empresas]);

    const filteredFideicomiso = useMemo(() => {
        if (searchFideicomiso.length < 2) return fideicomisoList;
        const query = searchFideicomiso.toLowerCase();
        return fideicomisoList.filter((item) =>
            item.label.toLowerCase().includes(query)
        );
    }, [searchFideicomiso, fideicomisoList]);

    const handleSearchFideicomiso = useCallback((value: string) => {
        setSearchFideicomiso(value);
    }, []);

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        handleClean,
        usuariosModalMethods,
        validadoresModalMethods,
        subirSherPointModalMethods,
        subirArchivoModalMethods,
        searchTerm,
        handleSearchCompanies,
        isValid,
        isFetchingFideicomiso,
        filteredFideicomiso,
        searchFideicomiso,
        fideicomisoList,
        handleSearchFideicomiso
    };
};