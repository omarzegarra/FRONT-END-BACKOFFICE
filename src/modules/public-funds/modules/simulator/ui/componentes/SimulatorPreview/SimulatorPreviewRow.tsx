import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { IGetDetailScheduleResponse } from "../../../interfaces/simulator.interface";

interface SimulatorPreviewRowProps {
    simulationDetail: IGetDetailScheduleResponse;
}

export const SimulatorPreviewRow = ({ simulationDetail }: SimulatorPreviewRowProps) => {

    return (
        <>
            <CustomTableCell align='center' sx={{ px: "1px" }}>
                {simulationDetail.fechaCorte}
            </CustomTableCell>
            <CustomTableCell align='center' sx={{ px: "1px" }}> 
                {simulationDetail.fechaPago}
            </CustomTableCell>
            <CustomTableCell align='center' sx={{ px: "1px" }}>
                {simulationDetail.inversion}
            </CustomTableCell>
            <CustomTableCell align='center' sx={{ px: "1px" }}>
                {simulationDetail.redencion}
            </CustomTableCell>
            <CustomTableCell align='center' sx={{ px: "1px" }}>
                {simulationDetail.utilidadGenerada}
            </CustomTableCell>
            <CustomTableCell align='center' sx={{ px: "1px" }}>
                {simulationDetail.retencion}
            </CustomTableCell>
            <CustomTableCell align='center' sx={{ px: "1px" }}>
                {simulationDetail.netoPagar}
            </CustomTableCell>
        </>
    )
}