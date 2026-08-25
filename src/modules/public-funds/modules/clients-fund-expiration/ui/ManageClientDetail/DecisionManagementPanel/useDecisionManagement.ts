import { useForm } from "react-hook-form";
import { decisionPanelFormSchema, DecisionPanelFormSchema } from "../../../schema/client-fundexp.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useGetFundFormsByDecision } from "../../../hooks/useGetFundFormsByDecision";
import { useClientFundExpContext } from "../../../provider/ClientFundExpProvider";
import { useGetDecisionsByFundExp } from "../../../hooks/useGeFundDecisionByProcess";
import { IFundExpDecisionResponse, IFundExpMethodResponse } from "modules/public-funds/modules/adm-fund-expiration/interfaces/fund-expiration.interface";
import { useEffect, useState } from "react";
import { useDecisionManagementStore } from "../../../store/useDecisionManagementStore";
import { useGetFundProcessById } from "modules/public-funds/modules/adm-fund-expiration/hooks/useGetFundProcessById";
import { useVoucherStore } from "../../../store/useVoucherStore";
import { useDeleteVoucherByIds } from "../../../hooks/useDeleteVoucherByIds";

export const useDecisionManagement = () => {

    const { setSelectedDecision, setSelectedForm } = useDecisionManagementStore()
    const unDeleteDeposit = useVoucherStore(state => state.unDeleteDeposit)
    const unbindDeposit = useVoucherStore(state => state.unbindDeposit)
    const depositsStore = useVoucherStore(state => state.deposits)

    const { selectedClientFundExp, setCurrentFundProcess, currentClientDecision, setValidationErrors, setCurrentClientDecision } = useClientFundExpContext();
    const [fundDecisionId, setFundDecisionId] = useState<number>();

    const { control, formState: { errors, isValid }, watch, setValue } = useForm<DecisionPanelFormSchema>({
        mode: "all",
        resolver: yupResolver(decisionPanelFormSchema)
    });

    const watchForm = watch("form");

    /* ******************************** Declaracion de Querys ****************************** */

    const { isFetchingFundForms, listFundForms } = useGetFundFormsByDecision(fundDecisionId)
    const { isFetchingListDecisionFundExp, listDecisionFundExp } = useGetDecisionsByFundExp(selectedClientFundExp.fundProcessId)
    const { fundProcessConfig } = useGetFundProcessById(String(selectedClientFundExp.fundProcessId))

    /* ******************************** Handlers ****************************** */

    const handleOnSelectDecision = async (option) => {
        const data = option?.data as IFundExpDecisionResponse
        if (!!data) {
            setFundDecisionId(data.id)
            setSelectedDecision(data)
            setValue("form", "")
            setValidationErrors([])
            setCurrentClientDecision({
                ...currentClientDecision,
                decision: null,
                form: null,
                idFundDecision: null,
                idFundForm: null,
                modificationDate: null,
                investments: [],
                withdrawals: []
            })

            if (depositsStore.length > 0) {
                depositsStore.forEach(d => {
                    unbindDeposit(d.id)
                    unDeleteDeposit(d.id)
                });
            }
        }
    }

    const handleOnSelectForm = async (option) => {
        const data = option?.data as IFundExpMethodResponse
        //console.log("handleForm", data)
        if (!!data) {
            setSelectedForm(data)
            setValidationErrors([])
            setCurrentClientDecision({
                ...currentClientDecision,
                decision: null,
                form: null,
                idFundForm: null,
                modificationDate: null,
                investments: [],
                withdrawals: []
            })

            if (depositsStore.length > 0) {
                depositsStore.forEach(d => {
                    unbindDeposit(d.id)
                    unDeleteDeposit(d.id)
                });
            }

        }
    }

    /* ********************** useEffects ************************ */
    useEffect(() => {
        if (fundProcessConfig) {
            setCurrentFundProcess(fundProcessConfig);
        }
    }, [fundProcessConfig]);

    useEffect(() => {
        if (!currentClientDecision || !listDecisionFundExp?.length) return;
        const decisionDto = listDecisionFundExp.find(d => d.id === currentClientDecision.idFundDecision);

        if (decisionDto) {
            setSelectedDecision(decisionDto);
            setFundDecisionId(decisionDto.id);
            setValue("decision", String(decisionDto.decisionCatalogId))
        }
    }, [currentClientDecision, listDecisionFundExp])

    useEffect(() => {
        if (!currentClientDecision || !listFundForms?.length) return;
        const formDto = listFundForms.find(f => f.id === currentClientDecision.idFundForm);
        if (formDto) {
            setSelectedForm(formDto);
            setValue("form", String(formDto.formCatalogId))
        }
    }, [currentClientDecision, listFundForms])

    return {
        control,
        isFetchingFundForms, listFundForms,
        isFetchingListDecisionFundExp, listDecisionFundExp,
        watchForm, handleOnSelectDecision, handleOnSelectForm
    }
}