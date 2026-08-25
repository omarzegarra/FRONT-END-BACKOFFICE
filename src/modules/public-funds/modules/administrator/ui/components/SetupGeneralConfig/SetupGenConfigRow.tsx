import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { IGeneralConfigResp } from "../../../interface/setup-fund.interface";
import { PencilEditIcon } from "@global/icons";
import { useSetupFundContext } from "../../../provider/SetupFundProvider";
import { getTextByObjId } from "modules/public-funds/modules/simulator/utils/formatUtils";
import { CURRENCIES } from "../../../const/SetupFundConst";

interface GenConfigRowProps {
    generalFundConfig: IGeneralConfigResp
}

export const SetupGenConfigRow = ({ generalFundConfig }: GenConfigRowProps) => {

    const { openModalGenConfigForm } = useSetupFundContext();

    return (
        <>
            <CustomTableCell
                width='100px'
                align='center'>
                {generalFundConfig.codFon}
            </CustomTableCell>
            <CustomTableCell
                width='280px'
                align='center'>
                {generalFundConfig.fundName}
            </CustomTableCell>
            <CustomTableCell
                width='100px'
                align='center'>
                {getTextByObjId(generalFundConfig.moneda, CURRENCIES)}
            </CustomTableCell>
            <CustomTableCell
                width='125px'
                align='center'>
                {generalFundConfig.teaIni}
            </CustomTableCell>
            <CustomTableCell
                width='125px'
                align='center'>
                {generalFundConfig.teaOpe}
            </CustomTableCell>
            <CustomTableCell
                width='100px'
                align='center'>
                {generalFundConfig.plazo}
            </CustomTableCell>
            <CustomTableCell
                width='150px'
                align='center'>
                {generalFundConfig.utilidad}
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                {generalFundConfig.fechaIniPreoperativa}
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                {!!generalFundConfig.horaFinPreoperativa
                    ? <div>
                        <span>{generalFundConfig.horaFinPreoperativa.split('T')[0]}</span><br />
                        <span className="text-slate-600">{generalFundConfig.horaFinPreoperativa.split('T')[1]}</span>
                    </div>
                    : <span></span>
                }
            </CustomTableCell>
            <CustomTableCell
                width='110px'
                align='center'>
                {generalFundConfig.cuotasMinimas}
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                    {!!generalFundConfig.fechaFinOperativa
                    ? <div>
                        <span>{generalFundConfig.fechaFinOperativa.split('T')[0]}</span><br />
                        <span className="text-slate-600">{generalFundConfig.fechaFinOperativa.split('T')[1]}</span>
                    </div>
                    : <span></span>
                }
            </CustomTableCell>
            <CustomTableCell
                width='100px'
                align='center'>
                <button type="button"
                    onClick={() => openModalGenConfigForm(generalFundConfig)}>
                    <span>
                        <PencilEditIcon />
                    </span>
                </button>
            </CustomTableCell>

        </>
    );
};