import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { IRegistrantesAsamResp } from "../../interface/asistentes.interface";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { useAsambleaRegistrantesContext } from "../../provider/AsambleaRegistrantesProvider";
import { ROL_TYPES } from "modules/asambleas-saf/modules/nomina-previo/const/asistencia-preview.const";
import { LinkIcon, PencilEditIcon } from "@global/icons";
import { useAsambleaRegistRow } from "./useAsambleaRegistRow";

interface RegistranteRowProps {
    registranteAsamblea: IRegistrantesAsamResp
}

export const AsambleaRegistrantesRow = ({ registranteAsamblea }: RegistranteRowProps) => {

    const { listRegistrantesSelected, handleSelectRegistrante, listRegEnvioSelected, handleSelectRegEnvio } = useAsambleaRegistrantesContext()

    const { handleOpenUrlJoinWebinar } = useAsambleaRegistRow()

    //Falta una condicion
    const disableRegisterWebinar = registranteAsamblea.zoomUrl !== null;
    const disableSendInvitation = registranteAsamblea.zoomUrl === null || registranteAsamblea.zoomUrl === "";

    return (
        <>

            <CustomTableCell width="90px" align="center">
                <div className="flex items-center justify-center h-full">
                    <CustomCheckbox
                        disabled={disableRegisterWebinar}
                        checked={listRegistrantesSelected.includes(registranteAsamblea)}
                        onChange={() => handleSelectRegistrante(registranteAsamblea)}
                    />
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='110px'
                align='center'>
                {registranteAsamblea.registrantId}
            </CustomTableCell>
            <CustomTableCell
                width='200px'
                align='center'>
                {registranteAsamblea.firstName}
            </CustomTableCell>
            <CustomTableCell
                width='200px'
                align='center'>
                {registranteAsamblea.lastName}
            </CustomTableCell>
            <CustomTableCell
                width='130px'
                align='center'>
                {ROL_TYPES[registranteAsamblea.role]}
            </CustomTableCell>

            <CustomTableCell
                width='120px'
                align='center'>
                {registranteAsamblea.documentNumber}
            </CustomTableCell>
            <CustomTableCell
                width='200px'
                align='center'>
                {registranteAsamblea.email}
            </CustomTableCell>
            <CustomTableCell
                width='100px'
                align='center'>
                {registranteAsamblea.shares}
            </CustomTableCell>
            <CustomTableCell
                width='130px'
                align='center'>
                {registranteAsamblea.participation + " %"}
            </CustomTableCell>

            <CustomTableCell
                width='100px'
                align='center'>

                <button type="button"
                    disabled={registranteAsamblea.zoomUrl === "" || registranteAsamblea.zoomUrl == null}
                    className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                    onClick={() => handleOpenUrlJoinWebinar(registranteAsamblea.zoomUrl)}
                >
                    <LinkIcon />
                </button>
            </CustomTableCell>
            <CustomTableCell width="90px" align="center">
                <div className="flex items-center justify-center h-full">
                    <CustomCheckbox
                        disabled={disableSendInvitation}
                        checked={listRegEnvioSelected.includes(registranteAsamblea)}
                        onChange={() => handleSelectRegEnvio(registranteAsamblea)}
                    />
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='160px'
                align='center'>
                {!!registranteAsamblea.fecEnvio
                    ? <div>
                        <span>{registranteAsamblea.fecEnvio.split('T')[0]}</span><br />
                        <span className="text-slate-600">{registranteAsamblea.fecEnvio.split('T')[1]}</span>
                    </div>
                    : <span></span>
                }
            </CustomTableCell>
            <CustomTableCell
                width='110px'
                align='center'>
                <button type="button"
                    disabled
                    className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                    //onClick={() => handleOpenUrlJoinWebinar(registranteAsamblea.zoomUrl)}
                >
                    <PencilEditIcon />
                </button>
            </CustomTableCell>


        </>
    );
};