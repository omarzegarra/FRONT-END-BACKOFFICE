import { useQuery } from "@tanstack/react-query";
import { listAllEmpresas } from "../services/operaciones-fideicomiso.service";
import { useMemo } from "react";

export const useGetCompaniesListOperacionesFideicomiso = () => {
    const { data, isFetching } = useQuery({
        queryKey: ["companies-list-operaciones-fideicomiso"],
        queryFn: listAllEmpresas,
    });

    const companiesList = useMemo(() => {
        return (data?.data ?? [])
            .filter((e) => e.label?.trim() !== "")
            .map((e) => ({
                value: e.id,
                label: e.label,
            }));
    }, [data]);

    return {
        companiesList,
        isFetchingCompanies: isFetching,
    };
};