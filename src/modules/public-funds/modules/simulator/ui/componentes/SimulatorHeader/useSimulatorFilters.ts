import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { INITIAL_VALUES_SIMULATOR_FILTERS, PERSON_TYPE, SIMULATOR_ACTIONS } from "../../../const";
import { simulatorReqSchema, SimulatorReqSchema } from "../../../schema/simulator.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useGetListInvFunds } from "../../../hooks/useGetListInvFunds";
import { useGetInvFundConfig } from "../../../hooks/useGetInvFundConfig";
import { useGetInvFundByDateConfig } from "../../../hooks/useGetInvFundByDateConfig";
import dayjs, { Dayjs } from "dayjs";
import { IGetSimulatorResponse } from "../../../interfaces/simulator.interface";
import { useGenerateSchedule } from "../../../hooks/useGenerateSchedule";
import { formatSchemaToFilterBody } from "../../../adapter/simulator-adapter";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";
import { dataURItoBlob } from "../../../utils/formatUtils";
import { useGetValidateClientQuote } from "../../../hooks/useGetValidateClientQuote";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useSimulatorContext } from "../../../provider/SimulatorProvider";
import { useGetListParticipants } from "modules/public-funds/hooks/useGetListParticipants";
import { IGetListParticipantsResponse } from "modules/public-funds/modules/subscription/interfaces/subscription.interface";
import { useGetFechasBloqueadas } from "../../../hooks/useGetFechasBloqueadas";

export const useSimulatorFilters = () => {

    const [infoMessage, setInfoMessage] = useState("");
    const [personType, setPersonType] = useState(PERSON_TYPE.NATURAL.ID);
    const [searchParticipant, setSearchParticipant] = useState("");
    const { setSimulationRequest, setShowSimulation } = useSimulatorContext();


    const { control, watch, setValue, formState: { errors, isValid }, handleSubmit } = useForm<SimulatorReqSchema>({
        defaultValues: INITIAL_VALUES_SIMULATOR_FILTERS,
        mode: "all",
        resolver: yupResolver(simulatorReqSchema)
    });

    const investmentType = watch("investmentType")
    const invFundCode = watch("investmentFund")
    const invDate = watch("investmentDate")
    const clientCode = watch("clientCode")

    let userCode = useAuthStore((state) => state.code);

    const { participantsList, isFetchingParticipants } = useGetListParticipants(searchParticipant);
    const { fundsList, isFetchingInvFundList } = useGetListInvFunds();
    const { fundConfig, isFetchingInvFundConfig } = useGetInvFundConfig(invFundCode);
    const { fundConfigByDate, isFetchingFundByDateConfig } = useGetInvFundByDateConfig(invFundCode, invDate);
    const { calculateSchedule, isPendingCalculate } = useGenerateSchedule();
    const { clientHasInvestment, isFetchingClientValidate } = useGetValidateClientQuote(invFundCode, clientCode);
    const { fechasBloqueadas, isFetchingFechasBloqueadas } = useGetFechasBloqueadas();
    
    const shouldDisableDate = (date: Dayjs) => {
    if (!fechasBloqueadas || isFetchingFechasBloqueadas) return false;

    return fechasBloqueadas.some(blockedDate =>
        date.isSame(blockedDate, "day")
    );
  };

    const handleOnFundChange = () => {
        setValue("invAmount", "");
        setShowSimulation(false)
    }

    const handleOnMonthChange = (date: Dayjs) => {

        if (fundConfig !== undefined) {
            let iniOpeDate = dayjs(fundConfig.fechaIniPreoperativa);

            if (date.isBefore(iniOpeDate, 'day')) {
                setValue("investmentDate", fundConfig.fechaIniPreoperativa);
            } else {
                setValue("investmentDate", date.format("YYYY-MM-DD"))
            }
        }
    }

    const handleOnExport = (data: IGetSimulatorResponse) => {
        downloadFile(dataURItoBlob(data.pdgenerado), data.pdfname);
    }

    const onBlurFieldClient = (data: IGetListParticipantsResponse) => {
        console.log("data", data);
        console.log("clientCode", clientCode);

        if (!!fundConfig)
            if (clientCode !== "") {
                console.log("xxx")
            }
    }

    const onSubmit = (data: SimulatorReqSchema) => {
        console.log("se ejecuta onSubmit", data);

        let enableValidClient;
        if (investmentType == '1') {//Primera inversion
            enableValidClient = false
        } else {
            enableValidClient = clientHasInvestment
        }

        let formatData = formatSchemaToFilterBody(data, enableValidClient, userCode, personType,
                SIMULATOR_ACTIONS.SIMULATE);

        setSimulationRequest(formatData)
        calculateSchedule(formatData);
    }

    useEffect(() => {
        if (!!investmentType) {
            setValue("clientCode", "")
        }

    }, [investmentType]);

    useEffect(() => {
        if (clientHasInvestment !== undefined) {
            clientHasInvestment
                ? toast.success("El código del cliente ingresado tiene inversión previa.")
                : toast.warning("El código del cliente ingresado no tiene inversión previa.")
        }

    }, [clientHasInvestment]);

    useEffect(() => {

        if (fundConfig) {
            console.log("fundConfig", fundConfig);
            //let data = useGetInvFundConfig(invFundCode)
            setInvDateByFund()
            setValue("currency", fundConfig.descMoneda)
            setValue("periodicity", fundConfig.descUtilidad)

            //if (!!clientCode) refetchClientValidate()
        }

    }, [fundConfig, setValue]);

    useEffect(() => {

        if (fundConfigByDate) {
            setInfoMessage(getInvDateInfoMessage())
        }

    }, [fundConfigByDate, setValue]);

    const getInvDateInfoMessage = () => {
        console.log("fundConfigByDate", fundConfigByDate);

        if (fundConfigByDate.tipoOperacion == 'C') {
            let totalCuotas = 0;

            if (parseFloat(fundConfigByDate.cuotasDisponibles) > 0) {
                totalCuotas = parseFloat(fundConfigByDate.cuotasDisponibles)
            } else {
                totalCuotas = 0.0
            }

            return "Existen " +
                (totalCuotas).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }) +
                " cuotas disponibles.";

        } else if (fundConfigByDate.tipoOperacion == 'S') {
            return "Existen cuotas disponibles.";
        }

        return ""
    }

    const setInvDateByFund = () => {
        console.log("setInvDateByFund");
        let currentDate = dayjs();
        let fechaIniOperativa = dayjs(fundConfig.fechaIniOperativa);

        if (fechaIniOperativa.isAfter(currentDate, 'day')) {
            setValue("investmentDate", fundConfig.fechaIniOperativa)
        } else {
            setValue("investmentDate", currentDate.format("YYYY-MM-DD"))
        }
    }

    return {
        control,
        investmentType,
        fundsList,
        fundConfig,
        isFetchingInvFundList,
        isFetchingInvFundConfig,
        shouldDisableDate,
        isFetchingFechasBloqueadas,
        handleOnMonthChange,
        errors,
        isValid,
        infoMessage,
        isFetchingFundByDateConfig,
        handleSubmit: handleSubmit(onSubmit),
        isPendingCalculate,
        handleOnExport,
        onBlurFieldClient,
        isFetchingClientValidate,
        personType,
        setPersonType,
        handleOnFundChange,
        isFetchingParticipants,
        participantsList,
        setSearchParticipant
    }
}