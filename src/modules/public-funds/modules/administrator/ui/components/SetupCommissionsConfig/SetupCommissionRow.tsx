import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { ICommissionResp, IGeneralConfigResp } from "../../../interface/setup-fund.interface";
import { PencilEditIcon } from "@global/icons";
import { useSetupFundContext } from "../../../provider/SetupFundProvider";

interface SetupCommissionsRowProps {
    commFundConfig: ICommissionResp
}

export const SetupCommissionsRow = ({ commFundConfig }: SetupCommissionsRowProps) => {

        const { openModalCommConfigForm } = useSetupFundContext();
    
    return (
        <>
            <CustomTableCell
                width='100px'
                align='center'>
                {commFundConfig.codFon}
            </CustomTableCell>
            <CustomTableCell
                width='270px'
                align='center'>
                {commFundConfig.fundName}
            </CustomTableCell>
            <CustomTableCell
                width='90px'
                align='center'>
                {commFundConfig.factorTipoCambioBvl}
            </CustomTableCell>
            <CustomTableCell
                width='90px'
                align='center'>
                {commFundConfig.valorFijoTipoCambioBvl}
            </CustomTableCell>
            <CustomTableCell
                width='80px'
                align='center'>
                {commFundConfig.factorComsionSab}
            </CustomTableCell>
            <CustomTableCell
                width='80px'
                align='center'>
                {commFundConfig.valorFijoComsionSab}
            </CustomTableCell>
            <CustomTableCell
                width='90px'
                align='center'>
                {commFundConfig.factorEmisionPoliza}
            </CustomTableCell>
            <CustomTableCell
                width='90px'
                align='center'>
                {commFundConfig.valorFijoEmisionPoliza}
            </CustomTableCell>
            <CustomTableCell
                width='80px'
                align='center'>
                {commFundConfig.factorArancelConasev}
            </CustomTableCell>
            <CustomTableCell
                width='80px'
                align='center'>
                {commFundConfig.valorFijoArancelConasev}
            </CustomTableCell>
            <CustomTableCell
                width='80px'
                align='center'>
                {commFundConfig.factorComsionBvl}
            </CustomTableCell>
            <CustomTableCell
                width='80px'
                align='center'>
                {commFundConfig.valorFijoComsionBvl}
            </CustomTableCell>
            <CustomTableCell
                width='80px'
                align='center'>
                {commFundConfig.factorComisionCavali}
            </CustomTableCell>
            <CustomTableCell
                width='80px'
                align='center'>
                {commFundConfig.valorFijoComisionCavali}
            </CustomTableCell>
            <CustomTableCell
                width='85px'
                align='center'>
                {commFundConfig.factorFondoLiquidacion}
            </CustomTableCell>
            <CustomTableCell
                width='85px'
                align='center'>
                {commFundConfig.valorFijoFondoLiquidacion}
            </CustomTableCell>
            <CustomTableCell
                width='85px'
                align='center'>
                {commFundConfig.factorFondoGarantia}
            </CustomTableCell>
            <CustomTableCell
                width='85px'
                align='center'>
                {commFundConfig.valorFijoFondoGarantia}
            </CustomTableCell>
            <CustomTableCell
                width='85px'
                align='center'>
                {commFundConfig.factorIgvComisiones}
            </CustomTableCell>
            <CustomTableCell
                width='85px'
                align='center'>
                {commFundConfig.valorFijoIgvComisiones}
            </CustomTableCell>
            <CustomTableCell
                width='100px'
                align='center'>
                <button type="button"
                    onClick={() => openModalCommConfigForm(commFundConfig)}>
                    <span>
                        <PencilEditIcon />
                    </span>
                </button>
            </CustomTableCell>

        </>
    );
};