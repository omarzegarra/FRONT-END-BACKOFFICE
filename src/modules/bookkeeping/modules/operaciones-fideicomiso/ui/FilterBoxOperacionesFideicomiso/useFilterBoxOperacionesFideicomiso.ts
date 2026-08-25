import { yupResolver } from "@hookform/resolvers/yup"
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form"
import { filterOperacionesFideicomisoSchema, FilterOperacionesFideicomisoSchema } from "../../schemas/filter-operaciones-fideicomiso.schema";
import { useGetCompaniesListOperacionesFideicomiso } from "../../hooks/useGetCompaniesListOperacionesFideicomiso";
import { useQuery } from "@tanstack/react-query";
import { listAllClientesPagoMasivo, listAllProveedores } from "../../services/operaciones-fideicomiso.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useOperacionesFideicomisoParams } from "../../store/useOperacionesFideicomisoParams";

export const useFilterBoxOperacionesFideicomiso = () => {

    const { control, handleSubmit, reset } = useForm<FilterOperacionesFideicomisoSchema>({
        resolver: yupResolver(filterOperacionesFideicomisoSchema),
        defaultValues: {
            company: "",
            estado: ""
        }
    });

    const { companiesList, isFetchingCompanies } = useGetCompaniesListOperacionesFideicomiso();
    const [ filteredCompanies, setFilteredCompanies ] = useState<typeof companiesList>([]);
    const [ searchTerm, setSearchTerm ] = useState("");
    const [ isSearching, setIsSearching ] = useState(false);
    const [ selectedCompanyId, setSelectedCompanyId ] = useState<string>("");
    const setLoader = useLoaderStore((state) => state.setLoader);

    const setBodyRequest = useOperacionesFideicomisoParams((state) => state.setBodyRequest);

    const { data: proveedores, isFetching: isFetchingProveedores } = useQuery({
        queryKey: ["proveedores", selectedCompanyId],
        queryFn: () => listAllProveedores({ empresaId: selectedCompanyId }),
        enabled: !!selectedCompanyId,
    });

    const { data: clientes, isFetching: isFetchingClientes } = useQuery({
        queryKey: ["clientes-pago-masivo", selectedCompanyId],
        queryFn: () => listAllClientesPagoMasivo({ empresaId: selectedCompanyId }),
        enabled: !!selectedCompanyId,
    });

    const handleSearchCompanies = (term: string) => {
        setSearchTerm(term);
        if (term.length >= 2) {
            setIsSearching(true);
        }
    };

    const handleSelectCompany = (data?: { value: string; label: string }) => {
        if (data?.value) {
            setSelectedCompanyId(data.value);
        }
    };

    useEffect(() => {
        if (!searchTerm || searchTerm.length < 2) {
            setFilteredCompanies([]);
            setIsSearching(false);
            return;
        }

        const filtered = companiesList.filter((company) =>
            company.label.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredCompanies(filtered);
        setIsSearching(false);
    }, [searchTerm, companiesList]);

    const onSubmit = (data: FilterOperacionesFideicomisoSchema) => {
        setLoader(true);
        setBodyRequest(data);
    }

    const handleProcesar = async () => {};

    const handleClean = () => {
        reset();
        setBodyRequest({ company: undefined, estado: undefined });
    };

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        searchTerm,
        filteredCompanies,
        companiesList,
        handleSearchCompanies,
        isSearching,
        isFetchingCompanies,
        handleProcesar,
        handleSelectCompany,
        setSelectedCompanyId,
        handleClean
    }
}