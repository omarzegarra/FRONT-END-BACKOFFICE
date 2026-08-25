import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { filterAssetDashboardSchema, FilterAssetDashboardSchema, FILTERS_DASHBOARD_DEFAULT } from "../schemas/dashboard-filter.schema";
import { useGetCompaniesListPatrimony } from "modules/asset-management/hooks/useGetCompaniesListPatrimony";
import { useAssetDashboardParams } from "../store/useAssetDashboardParams.store";
import { useQuery } from "@tanstack/react-query";
import { getDashboardStats, getDashboardSummary } from "../services/dashboard.service";
import { buildDashboardRequest } from "../utils/dashboard-request.util";
import { useEffect } from "react";
import { useDownloadDashboardReport } from "./report/useDownloadDashboardReport";

export const useAssetManagementDashboard = () => {

    const { control, reset, watch, getValues } = useForm<FilterAssetDashboardSchema>({
        resolver: yupResolver(filterAssetDashboardSchema),
        defaultValues: FILTERS_DASHBOARD_DEFAULT,
    });

    const setBodyRequest = useAssetDashboardParams((s) => s.setBodyRequest);
    const setUrlParams = useAssetDashboardParams((s) => s.setUrlParams);
    const setHasSearched = useAssetDashboardParams((s) => s.setHasSearched);
    const urlParams = useAssetDashboardParams((s) => s.urlParams);
    const bodyRequest = useAssetDashboardParams((s) => s.bodyRequest);
    const hasSearched = useAssetDashboardParams((s) => s.hasSearched);
    const resetState = useAssetDashboardParams((s) => s.resetState);

    const { companiesList, isFetchingCompanies } = useGetCompaniesListPatrimony();

    useEffect(() => {

    let debounceTimer: NodeJS.Timeout;

    const subscription = watch(() => {

        clearTimeout(debounceTimer);

        debounceTimer = setTimeout(() => {

            const data = getValues();

            const patrimonios = data.patrimonio;
            const tienePatrimonio = patrimonios?.length > 0;

            setHasSearched(tienePatrimonio);

            setBodyRequest({
                ...data,
                assetSearch: data.assetSearch?.trim() || null
            });

            setUrlParams({ page: 1 });

        }, 500);

    });

    return () => {
        clearTimeout(debounceTimer);
        subscription.unsubscribe();
    };

}, [watch]);

    const { data: summaryData, isFetching: isFetchingSummary } = useQuery({
        queryKey: ["dashboard-summary", bodyRequest],
        queryFn:  () => getDashboardSummary(
            buildDashboardRequest(bodyRequest, urlParams.size, urlParams.page)
        ),
        select: (res) => res.data,
        enabled: hasSearched && bodyRequest?.patrimonio?.length > 0
    });

    const { data: statsData, isFetching: isFetchingStats } = useQuery({
        queryKey: ["dashboard-stats", bodyRequest],
        queryFn:  () => getDashboardStats(
            buildDashboardRequest(bodyRequest, urlParams.size, urlParams.page)
        ),
        select: (res) => res.data,
        enabled: hasSearched && bodyRequest?.patrimonio?.length > 0
    });

    const handleClean = () => {
        reset();
        resetState();
    };

    const { download, isDownloading } = useDownloadDashboardReport();

    return {
        control,
        handleClean,
        companiesList,
        isFetchingCompanies,
        summaryData,
        isFetchingSummary,
        statsData,
        isFetchingStats,
        hasSearched,
        download, 
        isDownloading
    };
};