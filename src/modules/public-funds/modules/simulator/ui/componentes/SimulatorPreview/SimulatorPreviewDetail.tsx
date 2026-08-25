import { Table, TableBody, TableContainer, TableHead, TableRow } from "@mui/material";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { SCHEDULE_TABLEHEADER_COLUMNS } from "../../../const";
import { IGetTotalScheduleResponse } from "../../../interfaces/simulator.interface";
import { SimulatorPreviewRow } from "./SimulatorPreviewRow";
import { useSimulatorContext } from "../../../provider/SimulatorProvider";

interface SimulatorResultProps {
    scheduleSimulation: IGetTotalScheduleResponse;
}

export const SimulatorPreviewDetail = (props: SimulatorResultProps) => {

    const { simulationRequest } = useSimulatorContext();

    return (

        <div className='flex flex-col items-center gap-4 text-blue-400 mt-6'>
            <h3 className='font-medium text-xl w-full text-center'>
                {props.scheduleSimulation.mensaje}
            </h3>

            <div className="rounded-2xl border border-zinc-400 border-opacity-50 w-full py-4 px-3 grid grid-cols-2 gap-x-8 gap-y-4 place-items-center">
                <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                    <span className="font-medium">Valor Cuota:</span>
                    <span className="font-thin">{props.scheduleSimulation.valorCuota}</span>
                </div>
                <div className="grid grid-cols-[20rem,8rem] gap-x-2">
                    <span className="font-medium">Distribución de Utilidad:</span>
                    <span className="font-thin">{props.scheduleSimulation.pagoUtilidades}</span>
                </div>

                <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                    <span className="font-medium">Cantidad de Cuotas:</span>
                    <span className="font-thin">{props.scheduleSimulation.numeroCuotas}</span>
                </div>
                <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                    <span className="font-medium">Rendimiento Estimado (TEA):</span>
                    <span className="font-thin">{props.scheduleSimulation.rendimientoEstimado}</span>
                </div>

                <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                    <span className="font-medium">Moneda:</span>
                    <span className="font-thin">{props.scheduleSimulation.moneda}</span>
                </div>
                <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                    <span className="font-medium">Fecha de Inversión:</span>
                    <span className="font-thin">{props.scheduleSimulation.fechaEntrada}</span>
                </div>

                {props.scheduleSimulation.tipoColocador == 'P'
                    ? <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                        <span className="font-medium">Comisión Colocación:</span>
                        <span className="font-thin">{props.scheduleSimulation.comsionesIntermediacion}</span>
                    </div>
                    : <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                        <span className="font-medium">Comisión Intermediación:</span>
                        <span className="font-thin">{props.scheduleSimulation.comsionesIntermediacion}</span>
                    </div>
                }

                <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                    <span className="font-medium">Plazo (Meses):</span>
                    <span className="font-thin">{props.scheduleSimulation.plazo}</span>
                </div>

                <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                    <span className="font-medium">Inversión Inicial:</span>
                    <span className="font-thin">{props.scheduleSimulation.importeDepositar}</span>
                </div>
                <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                    <span className="font-medium">Monto Depositado:</span>
                    <span className="font-thin">{props.scheduleSimulation.montoDepositado}</span>
                </div>
            </div>

            <h3 className='font-medium text-xl w-full text-center my-3'>
                Cronograma Propuesto
            </h3>

            <TableContainer
                sx={{
                    paddingBottom: "0px",
                    overflow: "auto",
                    position: "relative",
                    height: props.scheduleSimulation.listSimuladorDTO.length > 10 ? "800px" : "auto",
                    "&::-webkit-scrollbar": {
                        height: "18px",
                    },
                    "&::-webkit-scrollbar-track": {
                        background: "#74C947",
                        borderRadius: "10px",
                        height: "18px",
                    },
                    "&::-webkit-scrollbar-thumb": {
                        background: "#FFFFFF",
                        borderRadius: "10px",
                        border: "2px solid transparent",
                        backgroundClip: "content-box",
                    },
                }}
            >
                <Table className="table-fixed w-full border border-[#E7E8EB]">
                    <TableHead className="sticky top-0 z-10 bg-skyblue-800">
                        <TableRow className="h-[45px]">
                            {SCHEDULE_TABLEHEADER_COLUMNS.map((col, index) => (

                                (index === 5)
                                    ? <CustomTableCell
                                        align='center'
                                        key={col.id}>
                                        {simulationRequest.tipoPersona === 'JD'
                                            ? col.label + ' (0.00%)'
                                            : simulationRequest.tipoPersona === 'JN'
                                                ? col.label + ' (4.99%)'
                                                : col.label + ' (5.00%)'
                                        }
                                    </CustomTableCell>

                                    : <CustomTableCell
                                        align='center'
                                        key={col.id}>
                                        {col.label}
                                    </CustomTableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody
                        className="bg-white"
                        style={{
                            height: "auto",
                            position: "relative",
                        }}
                    >
                        {props.scheduleSimulation.listSimuladorDTO.map((simulationDetail, index) => {
                            return (
                                <TableRow
                                    className="h-[45px]"
                                    style={{
                                        width: '100%',
                                        backgroundColor: '#FFF'
                                    }}
                                    key={index}
                                >

                                    <SimulatorPreviewRow simulationDetail={simulationDetail} />

                                </TableRow>
                            );
                        })}

                        <TableRow
                            className="sticky bottom-0 z-10 bg-white"
                            style={{
                                width: "100%"
                            }}
                            key={"simulator-total"}
                        >
                            <CustomTableCell align="center" />
                            <CustomTableCell align="center" />
                            <CustomTableCell align="center">
                                <strong>TOTALES</strong>
                            </CustomTableCell>
                            <CustomTableCell align="center">
                                <strong>{props.scheduleSimulation.totalRedencion}</strong>
                            </CustomTableCell>
                            <CustomTableCell align="center">
                                <strong>{props.scheduleSimulation.totalUtildad}</strong>
                            </CustomTableCell>
                            <CustomTableCell align="center">
                                <strong>{props.scheduleSimulation.totalReTencion}</strong>
                            </CustomTableCell>
                            <CustomTableCell align="center">
                                <strong>{props.scheduleSimulation.totalNetoPagar}</strong>
                            </CustomTableCell>
                        </TableRow>

                    </TableBody>

                </Table>

            </TableContainer>

        </div>

    );
};
