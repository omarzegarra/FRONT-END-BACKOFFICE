import { useLoaderStore } from "@global/store/loader/useLoader";
import { yupResolver } from "@hookform/resolvers/yup"
import { useGetCompaniesListPatrimony } from "modules/asset-management/hooks/useGetCompaniesListPatrimony";
import { filterAssetSchema, FilterAssetSchema } from "modules/asset-management/modules/asset-management/schemas/filter-asset.schema"
import { downloadPatrimonyResumReport } from "modules/asset-management/modules/asset-management/services/asset-management.service";
import { useQueryParamsAssetStore } from "modules/asset-management/modules/asset-management/store/useQueryParamsAssetStore";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form"
import { toast } from "react-toastify";

export const useFilterBoxAssetManagementResum = () => {
    const { control, formState: { isValid }, handleSubmit, reset } = useForm<FilterAssetSchema>({
        resolver: yupResolver(filterAssetSchema),
        defaultValues: {
            company: ""
        }
    });

    const { companiesList, isFetchingCompanies } = useGetCompaniesListPatrimony();
    const [ filteredCompanies, setFilteredCompanies ] = useState<typeof companiesList>([]);
    const [ searchTerm, setSearchTerm ] = useState("");
    const [ isSearching, setIsSearching ] = useState(false);
    const setLoader = useLoaderStore((state) => state.setLoader);
    const setBodyRequest = useQueryParamsAssetStore((state) => state.setBodyRequest);
    const setUrlParams = useQueryParamsAssetStore((state) => state.setUrlParams);

    const onSubmit = (data: FilterAssetSchema) => {
        const companyCode = data.company && typeof data.company === "object"? (data.company as { value: number }).value: data.company?? null;
        setBodyRequest({ company: String(companyCode) });
    };

    const handleSearchCompanies = (term: string) => {
        setSearchTerm(term);
        if (term.length >= 2) {
            setIsSearching(true);
        }
    }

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

    const handleClean = () => {
        reset();
        setSearchTerm("");
        setFilteredCompanies([]);
        setBodyRequest({  company: " "});
        setUrlParams({ page: 1, size: 5 });
    }

    const handleDownloadReport = async () => {
        try {
            setLoader(true);
            await downloadPatrimonyResumReport("pdf");
        } catch (error: unknown) {
            if (error instanceof Error) {
                toast.error(`Error al generar el reporte: ${error.message}`);
            } else {
                toast.error("Error desconocido al generar el reporte");
            }
        } finally {
           setLoader(false);
        }
    }

    const handleDownloadReportExcel = async () => {
        try {
            setLoader(true);
            await downloadPatrimonyResumReport("excel");
        } catch (error: unknown) {
            if (error instanceof Error) {
                toast.error(`Error al generar el reporte: ${error.message}`);
            } else {
                toast.error("Error desconocido al generar el reporte");
            }
        } finally {
              setLoader(false);
        }
    }

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        searchTerm,
        filteredCompanies,
        companiesList,
        handleSearchCompanies,
        isSearching,
        isFetchingCompanies,
        isValid,
        handleClean,
        handleDownloadReport,
        handleDownloadReportExcel
    }
}