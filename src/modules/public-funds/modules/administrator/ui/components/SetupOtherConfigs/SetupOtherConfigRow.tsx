import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { IOtherConfigResp } from "../../../interface/setup-fund.interface";
import { SearchIcon, WarningIcon } from "@global/icons";
import { Chip, CircularProgress, Tooltip } from "@mui/material";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";
import { useSetupFundContext } from "../../../provider/SetupFundProvider";

interface OtherConfigRowProps {
    otherConfigFund: IOtherConfigResp,
    isFetchingAgentColsByFund: boolean,
    isFetchingCronoConfigFund: boolean,
    isValidateCrono: boolean,
    agentColsByFund: Object
}

export const SetupOtherConfigRow = ({ otherConfigFund, isFetchingAgentColsByFund,
    isFetchingCronoConfigFund, isValidateCrono, agentColsByFund }: OtherConfigRowProps) => {

    const { colocAgents, openModalAgentsConfigForm } = useSetupFundContext();

    return (
        <>
            <CustomTableCell
                width="80px"
                align='center'>
                {otherConfigFund.codFondo}
            </CustomTableCell>
            <CustomTableCell
                width="270px"
                align='center'>
                {otherConfigFund.nomFondo}
            </CustomTableCell>

            <CustomTableCell
                width="125px"
                align='center'>
                <Tooltip title={
                    <div>
                        <div>INTRANET: {otherConfigFund.intranet}</div>
                        <div>DIA PAGO: {otherConfigFund.diaPago}</div>
                    </div>
                } placement="top" arrow>
                    <span>
                        {otherConfigFund.intranet === 'S' && otherConfigFund.diaPago !== "0" &&
                            otherConfigFund.diaPago !== null
                            ? <CheckAproveIcon />
                            : <WarningIcon />
                        }
                    </span>
                </Tooltip>

            </CustomTableCell>

            <CustomTableCell
                width="125px"
                align='center'>
                {!isFetchingCronoConfigFund
                    ? isValidateCrono
                        ? <CheckAproveIcon />
                        : <WarningIcon />
                    : <CircularProgress size={20} />
                }

            </CustomTableCell>
            <CustomTableCell
                width="400px"
                align='center'
            >
                {isFetchingAgentColsByFund
                    ? <CircularProgress size={20} />
                    : (<>
                        {agentColsByFund[otherConfigFund.codFondo] !== undefined
                            ? <Chip variant="outlined"
                                label={agentColsByFund[otherConfigFund.codFondo].agentColIds.length > 1
                                    ? colocAgents[agentColsByFund[otherConfigFund.codFondo].agentColIds[0]].name + " ... +" + (agentColsByFund[otherConfigFund.codFondo].agentColIds.length - 1)
                                    : colocAgents[agentColsByFund[otherConfigFund.codFondo].agentColIds[0]].name
                                } />
                            : <Chip variant="outlined"
                                label={"No hay colocaciones"}
                                color={"error"} />
                        }

                        <button type="button"
                            onClick={() => {
                                let agentConfig = agentColsByFund[otherConfigFund.codFondo];
                                if (agentConfig === undefined) {
                                    agentConfig = {
                                        fundCode: otherConfigFund.codFondo,
                                        agentColIds: []
                                    }
                                }

                                openModalAgentsConfigForm(agentConfig)
                            }}>

                            <span className="mx-2">
                                <SearchIcon fill='#268a97ff' fontSize="small" />
                            </span>

                        </button>
                    </>
                    )
                }
            </CustomTableCell>
            <CustomTableCell
                width="120px"
                align='center'>
                    {!!otherConfigFund.plazoPermanencia
                        ? otherConfigFund.plazoPermanencia
                        : 'Sin información'
                    }
            </CustomTableCell>

        </>
    );
};