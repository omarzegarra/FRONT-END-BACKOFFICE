import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { InfoCircleIcon, PencilEditIcon } from "@global/icons";
import { Tooltip } from "@mui/material";
import { useClientesContext } from "../../provider/ClientesProvider";
import { IGetListClientFormatted } from "../../interface/clients.interface";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";


interface RowClienteProps {
    cliente: IGetListClientFormatted;
}

export const RowClientes = ({ cliente }: RowClienteProps) => {
    const { openModalEditClienteFirmante, openModalInfoClienteParticipaciones, handleSelectClientConfigCP, listClientConfigCP } = useClientesContext();


    return (
        <>
            <CustomTableCell width="80px" align="center">
                    <CustomCheckbox
                        checked={listClientConfigCP.includes(cliente)}
                        onChange={() => handleSelectClientConfigCP(cliente)}
                    />
            </CustomTableCell>

            <CustomTableCell
                width='80px'
                align='center'>
                <div className="flex items-center justify-center gap-1">
                    <button type="button" onClick={() => openModalEditClienteFirmante(cliente.clientCode)}>
                        <Tooltip title="Editar" placement="top" arrow>
                            <span>
                                <PencilEditIcon />
                            </span>
                        </Tooltip>
                    </button>
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='100px'
                align='center'>
                <span>{cliente.clientCode}</span>
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                <span>{cliente.clientName}</span>
            </CustomTableCell>
            <CustomTableCell
                width='130px'
                align='center'>
                <div className="flex items-center justify-center gap-8">
                    <button type="button" onClick={() => openModalInfoClienteParticipaciones(cliente.clientCode)}>
                        <Tooltip title="Participación en Fondos" placement="top" arrow>
                            <span>
                                <InfoCircleIcon />
                            </span>
                        </Tooltip>
                    </button>
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='130px'
                align='center'>
                {cliente.cpGenerationEnabled == String(1)
                    ? 'Si'
                    : cliente.cpGenerationEnabled == String(0)
                        ? 'No'
                        : ''
                }
            </CustomTableCell>
            <CustomTableCell
                width='150px'
                align='center'>
                {cliente.subjectCpTypeDesc}
            </CustomTableCell>
            <CustomTableCell
                width='200px'
                align='center'>
                {cliente.subjectCpName}
            </CustomTableCell>
            <CustomTableCell
                width='150px'
                align='center'>
                {cliente.subjectCpDoc}
            </CustomTableCell>
            <CustomTableCell
                width='150px'
                align='center'>
                {cliente.subjectCpPhone}
            </CustomTableCell>
            <CustomTableCell
                width='150px'
                align='center'>
                {cliente.subjectCpEmail}
            </CustomTableCell>
            <CustomTableCell
                width='150px'
                align='center'>
                {cliente.signatureTypeDescCp}
            </CustomTableCell>
            <CustomTableCell
                width='150px'
                align='center'>
                <div className="flex flex-col gap-y-2">
                    {cliente.signatoryEmail[0]}
                    {cliente.emailsAmount > 1 ? (
                        <Tooltip title={
                            <>
                                {cliente.signatoryEmail.slice(1).map((email, index) => (
                                    <div key={index}>{email}</div>
                                ))}
                            </>
                        } placement="top" arrow>
                            <span className="px-2 py-1 bg-[#5fc9ff] w-fit m-auto rounded-md text-white text-sm cursor-pointer">
                                {cliente.emailsAmount - 1} más
                            </span>
                        </Tooltip>
                    ) : null}
                </div>


            </CustomTableCell>
        </>
    );
};
