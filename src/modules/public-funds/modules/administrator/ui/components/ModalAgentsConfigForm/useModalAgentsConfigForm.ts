import { useModal } from "@global/hooks/useModal";
import { useSetupFundContext } from "../../../provider/SetupFundProvider";
import { useForm } from "react-hook-form";
import { AgentsConfigReqSchema, agentsConfReqSchema } from "../../../schema/administrator.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useUpdateAgentColByFund } from "../../../hooks/useUpdateAgentColByFund";
import { IAgentColocByFundResp } from "../../../interface/setup-fund.interface";

export const useModalAgentsConfigForm = () => {

    const { modalAgentsConfigForm, agentColByFundReq } = useSetupFundContext()

    const modalMethods = useModal()

    const { control, setValue, handleSubmit } = useForm<AgentsConfigReqSchema>({
        defaultValues: { agentColIds: [] },
        mode: "all",
        resolver: yupResolver(agentsConfReqSchema)
    })

    const { updateAgentCol, isSuccessUpdate } = useUpdateAgentColByFund();
    const [objToSave, setObjToSave] = useState<IAgentColocByFundResp>();

    const onSubmit = (data: any) => {
        setObjToSave({
            ...agentColByFundReq,
            agentColIds: data.agentColIds.map((d) => Number(d))
        })
        modalMethods.openModal();
    }

    const onConfirmAction = () => {
        console.log("onConfirmation", objToSave);
        updateAgentCol(objToSave)
        modalMethods.closeModal()
    }

    const onCloseConfirm = () => {
        setObjToSave(null)
        modalMethods.closeModal()
    }

    useEffect(() => {
        if (agentColByFundReq) {
            setValue("agentColIds", agentColByFundReq.agentColIds.map((id) => String(id)))
        }
    }, [])

    useEffect(() => {
        if (isSuccessUpdate) {
            modalAgentsConfigForm.closeModal()
        }
    }, [isSuccessUpdate])

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        onConfirmAction,
        onCloseConfirm,
        modalMethods
    };
}