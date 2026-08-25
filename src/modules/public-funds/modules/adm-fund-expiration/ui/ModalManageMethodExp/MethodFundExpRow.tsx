import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell"
import { IFundExpConfigDto, IFundExpConfigResponse, IFundExpMethodResponse } from "../../interfaces/fund-expiration.interface"
import { CustomMultipleSelect } from "@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect"
import { useForm } from "react-hook-form"
import { formatListOptionsAgtCol } from "modules/public-funds/modules/administrator/adapter/setup-fund.adapter"
import { IColocAgentsResp } from "modules/public-funds/modules/administrator/interface/setup-fund.interface"
import { SavingIcon } from "@global/icons"
import { useUpdateAgentMethodFund } from "../../hooks/useUpdateAgentMethodFund"
import { useState } from "react"
import { STATUS_FUNDEXPIRATION } from "modules/public-funds/const"
import { useUpdateStatusMethodFund } from "../../hooks/useUpdateStatusMethodFund"
import { CustomSwitchEnable } from "modules/public-funds/atoms/CustomSwitchEnable"

interface MethodFundExpProps {
    methodfundExpConfig: IFundExpMethodResponse;
    colocAgents: IColocAgentsResp[];
    isFetchingColocAgents: boolean;
    fundExpConfig: IFundExpConfigDto
}

export const MethodFundExpRow = ({ methodfundExpConfig, colocAgents, isFetchingColocAgents, fundExpConfig }: MethodFundExpProps) => {

    const { control, watch } = useForm({
        defaultValues: {
            distribuidores: methodfundExpConfig.agents.map(a => String(a.agentId))
        }
    });

    const [disabledAgents, setDisabledAgents] = useState<boolean>(true);
    const { updateAgentMethodFundAsync } = useUpdateAgentMethodFund();
    const { updateStatusMethodFundAsync } = useUpdateStatusMethodFund();
    const watchDistribuidores = watch("distribuidores")

    const handleUpdateAgents = () => {
        let req = {
            idFundForm: Number(methodfundExpConfig.id),
            agentIds: watchDistribuidores.map(o => Number(o))
        }

        updateAgentMethodFundAsync(req)
    }

    const handleFetchDelete = (value: string, values: string[]) => {
        setDisabledAgents(
            areArraysEqual(values.map(a => Number(a)), methodfundExpConfig.agents.map(a => a.agentId))
        )

        return null
    }

    const areArraysEqual = (a: number[], b: number[]): boolean => {
        if (a.length !== b.length) return false;

        const sortedA = [...a].sort();
        const sortedB = [...b].sort();

        return sortedA.every((value, index) => value === sortedB[index]);
    };

    const handleSwitchChange = (value: boolean) => {
        updateStatusMethodFundAsync({
            fundMethodId: methodfundExpConfig.id,
            enabled: value ? 'S' : 'N'
        });
    };

    return (

        <>
            <>
                <CustomTableCell
                    width='90px'
                    align='center'>
                    {methodfundExpConfig.fundDecisionDescription}
                </CustomTableCell>
                <CustomTableCell
                    width='90px'
                    align='center'>
                    {methodfundExpConfig.formCatalogDescription}
                </CustomTableCell>
                <CustomTableCell
                    width='90px'
                    align='center'>
                    <div className='flex items-center justify-center'>
                        <CustomSwitchEnable
                            checked={methodfundExpConfig.enabled === "S"}
                            onChange={handleSwitchChange}
                            msgConfirmation={"¿Está seguro que desea inhabilitar la forma " +
                                methodfundExpConfig.formCatalogDescription + " (" + methodfundExpConfig.fundDecisionDescription + ")?"}
                        />
                    </div>
                </CustomTableCell>
                <CustomTableCell
                    width='200px'
                    align='center'>
                    <div className='flex items-center justify-center gap-4'>
                        <CustomMultipleSelect
                            items={formatListOptionsAgtCol(colocAgents)}
                            name='distribuidores'
                            control={control}
                            placeholder='Digite'
                            height='h-[50px]'
                            isLoading={isFetchingColocAgents}
                            handleFetchDelete={handleFetchDelete}
                        />
                        <button type="button"
                            disabled={fundExpConfig.estado === STATUS_FUNDEXPIRATION.FINISHED.ID || disabledAgents}
                            onClick={handleUpdateAgents}
                            className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-400 disabled:opacity-60"
                        >
                            <span>
                                <SavingIcon />
                            </span>
                        </button>
                    </div>

                </CustomTableCell>

            </>

        </>
    )
}