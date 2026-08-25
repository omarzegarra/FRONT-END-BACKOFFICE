import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CancelCircleIcon, CheckIcon, PencilEditIcon, TrashIcon } from "@global/icons";
import { Tooltip } from "@mui/material";
import { IPuntoAgendaFormatted } from "../../interface/puntos-agenda";
import { usePuntosAgendaContext } from "../../provider/PuntosAgendaProvider";


interface RowPuntosAgendaProps {
    agendaPoint: IPuntoAgendaFormatted;
}

export const RowPuntosAgenda = ({ agendaPoint }: RowPuntosAgendaProps) => {
    const { openModalEditPuntoAgenda, openModalDeletePuntoAgenda } = usePuntosAgendaContext();

    return (
        <>
            <CustomTableCell
                width='180px'
                align='center'>
                <span>{agendaPoint.year}</span>
            </CustomTableCell>
            <CustomTableCell
                width='300px'
                align='center'>
                <div className="flex flex-col">
                    <span>{agendaPoint.description}</span>
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                {agendaPoint.quorumTypeDesc}
            </CustomTableCell>

            <CustomTableCell
                width='150px'
                align='center'>
                {agendaPoint.derechoSep === 'S'
                    ? 'Si'
                    : 'No'
                }
            </CustomTableCell>

            <CustomTableCell
                width='150px'
                align='center'>
                {agendaPoint.closeConfig === 'S'
                    ? <CheckIcon color="success" />
                    : '-'
                }
            </CustomTableCell>

            <CustomTableCell
                width='220px'
                align='center'>
                <div className="flex items-center justify-center gap-8">
                    <button
                        type="button"
                        onClick={() => openModalEditPuntoAgenda(agendaPoint.id)}
                        disabled={agendaPoint.closeConfig === 'S'}
                        className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                    >
                        <Tooltip title="Editar" placement="top" arrow>
                            <span>
                                <PencilEditIcon />
                            </span>
                        </Tooltip>
                    </button>

                    <button type="button"
                        onClick={() => openModalDeletePuntoAgenda(agendaPoint.id)}
                        disabled={agendaPoint.closeConfig === 'S'}
                        className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                    >
                        <Tooltip title="Eliminar" placement="top" arrow>
                            <span>
                                <TrashIcon />
                            </span>
                        </Tooltip>
                    </button>
                </div>
            </CustomTableCell>
        </>
    );
};
