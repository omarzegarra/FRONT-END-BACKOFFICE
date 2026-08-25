import { useForm } from "react-hook-form";
import { clientFundExpFormSchema, ClientFundExpFormSchema } from "../../../schema/client-fundexp.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useGetSelectFilters } from "../../../hooks/useGetSelectFilters";
import { useIsUserSaf } from "../../../hooks/useIsUserSaf";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useEffect } from "react";
import { useClientFundExpContext } from "../../../provider/ClientFundExpProvider";
import { schemaToClientFundRequest, transformRequestToFilterSchema } from "../../../adapter/client-fundexp.adapter";
import { CLIENT_FUNDEXP_INITIAL_FILTERS, FUNDEXPIRATIONS_KIND_FILTERS, INITIAL_FILTERS } from "../../../const";
import { INITIAL_VALUES_PAGINATION } from "modules/public-funds/const";
import { isEmptyValue } from "modules/public-funds/utils/formatUtils";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";
import { exportFundExpClients } from "../../../services/client-fundexp.service";
import { useExportFundExpClient } from "../../../hooks/useExportFundExpClient";
import { useExportTransfersByFundExp } from "../../../hooks/useExportTransfersByFundExp";
import { useMigrateToInvestment } from "../../../hooks/useMigrateToInvestment";

export const useClientFundExpFilters = () => {

    const {
        setClientFundExpBodyFilters,
        setMainViewPaginationParams,
        clientFundExpBodyFilters,
        profile,
        selectedClientsToMigrate,
        resetSelectedClientsToMigrate
    } = useClientFundExpContext();
    const user = useAuthStore((state) => state.user)

    const { control, formState: { errors, isValid }, handleSubmit, watch, getValues, resetField } = useForm<ClientFundExpFormSchema>({
        defaultValues: !!clientFundExpBodyFilters ? transformRequestToFilterSchema(clientFundExpBodyFilters) : INITIAL_FILTERS,
        mode: "all",
        resolver: yupResolver(clientFundExpFormSchema)
    });

    const watchAgent = watch("distAgent");
    const watchOfficer = watch("functionary")
    const watchFundProccess = watch("invFund")

    const invFundFilterInput = {
        ...CLIENT_FUNDEXP_INITIAL_FILTERS,
        kind: FUNDEXPIRATIONS_KIND_FILTERS.INVESTMENT_FUND
    }

    const distribuitorFilterInput = {
        ...CLIENT_FUNDEXP_INITIAL_FILTERS,
        kind: FUNDEXPIRATIONS_KIND_FILTERS.DISTRIBUTOR,
        username: user
    }

    const officerFilterInput = {
        ...CLIENT_FUNDEXP_INITIAL_FILTERS,
        kind: FUNDEXPIRATIONS_KIND_FILTERS.COMMERCIAL_OFFICER,
        idDistributor: watchAgent
    }

    const participantFilterInput = {
        ...CLIENT_FUNDEXP_INITIAL_FILTERS,
        kind: FUNDEXPIRATIONS_KIND_FILTERS.PARTICIPANT,
        idDistributor: watchAgent,
        idOfficer: watchOfficer
    }

    const invesmentFundQuery = useGetSelectFilters(invFundFilterInput)
    const distribuitorQuery = useGetSelectFilters(distribuitorFilterInput)
    const officerQuery = useGetSelectFilters(officerFilterInput)
    const participantQuery = useGetSelectFilters(participantFilterInput)
    const { isSafUser, isFetchingIsUser } = useIsUserSaf()
    const { exportFundExpAsync } = useExportFundExpClient()
    const { exportTransfersFundExpAsync } = useExportTransfersByFundExp()
    const { migrateToInvestmentAsync } = useMigrateToInvestment()

    const onSubmit = (data: ClientFundExpFormSchema) => {
        if (isSafUser) {
            setClientFundExpBodyFilters(schemaToClientFundRequest(data))
            setMainViewPaginationParams(INITIAL_VALUES_PAGINATION)    
        } else {
            if (isEmptyValue(watchAgent)) {
                toast.warning("Debe colocar un agente distribuidor obligatoriamente.")
            } else {
                setClientFundExpBodyFilters(schemaToClientFundRequest(data))
                setMainViewPaginationParams(INITIAL_VALUES_PAGINATION)    
            }
        }

    }

    const handleRefreshTable = () => {
        queryClient.invalidateQueries({
            queryKey: ["getClientFundExpiration"]
        })
    }

    const handleExportTransfers = () => {
        exportTransfersFundExpAsync(watchFundProccess)
    }

    const handleExportInfo = () => {
        exportFundExpAsync(schemaToClientFundRequest(getValues()))
    }

    const handleMigrateToInvestments = async () => {
        await migrateToInvestmentAsync(selectedClientsToMigrate.map((client) => client.clientManageId))
        resetSelectedClientsToMigrate()
    }

    useEffect(() => {
        if(watchAgent) resetField("functionary")
    }, [watchAgent])


    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        errors,
        isValid,
        invesmentFundQuery,
        distribuitorQuery,
        officerQuery,
        participantQuery,
        isSafUser,
        isFetchingIsUser,
        handleRefreshTable,
        handleExportInfo,
        handleExportTransfers,
        handleMigrateToInvestments,
        selectedClientsToMigrate,
        profile
    }
}