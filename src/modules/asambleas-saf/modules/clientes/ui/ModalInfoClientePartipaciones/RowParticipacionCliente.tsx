import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell'
import { IGetParticipacionesClienteFormatted } from '../../interface/clients.interface';


interface props {
    participacion: IGetParticipacionesClienteFormatted;
}

export const RowParticipacionCliente = ({ participacion }: props) => {

    return (
        <>
            <CustomTableCell
                align='center'
                sx={{ px: "8px" }}
            >
                {participacion.fundCode}
            </CustomTableCell>
            <CustomTableCell
                align='center'
                sx={{ px: "8px" }}
            >
                {participacion.fundName}
            </CustomTableCell>
            <CustomTableCell
                align='center'
                sx={{ px: "8px" }}
            >
                {Number.parseInt(String(participacion.quotasAmount))}
            </CustomTableCell>

        </>
    )
}
