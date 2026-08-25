import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useClientesContext } from "../../provider/ClientesProvider";
import { Skeleton, Table, TableBody, TableContainer, TableHead, TableRow } from "@mui/material";
import { useGetListParticipacionesCliente } from "../../hooks/useGetParticipacionesCliente";
import { useFilterParamsClient } from "../../store/useFilterParamsClient";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { RowParticipacionCliente } from "./RowParticipacionCliente";
import { TABLE_PARTICIPACIONES_CLIENTE } from "../../const/client-config";

export const ModalInfoClientePartipaciones = () => {

    const { modalInfoClienteParticipaciones: { open, closeModal }, selectedInfoClienteId } = useClientesContext();
    const { bodyRequest: { fechaCierre } } = useFilterParamsClient();
    const { listParticipacionesCliente, isFetchingListParticipacionesCliente } = useGetListParticipacionesCliente(selectedInfoClienteId, fechaCierre);

    return (
        <CustomModal
            onClose={closeModal}
            open={open}
            width="800px"
        >
            {
                isFetchingListParticipacionesCliente ? (
                    <Skeleton
                        variant='rectangular'
                        height={350}
                        width={"full"}
                    />
                ) :
                    (
                        <div className='flex flex-col gap-4 text-blue-400 mt-8'>
                            <h3 className='font-bold text-lg lg:text-[32px] text-left'>
                                Cliente {selectedInfoClienteId} - Participaciones
                            </h3>
                            <TableContainer
                                sx={{
                                    paddingBottom: "0px",
                                    overflow: "auto",
                                    position: "relative",
                                    height: "auto",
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
                                <colgroup>
                                    <col style={{ width: '20%' }} />
                                    <col style={{ width: '60%' }} />
                                    <col style={{ width: '20%' }} />
                                </colgroup>
                                <Table className="table-fixed w-full border border-[#E7E8EB]">
                                    <TableHead>
                                        <TableRow>
                                            {TABLE_PARTICIPACIONES_CLIENTE.map((col) => (
                                                <CustomTableCell
                                                    align='center'
                                                    width={col.width}
                                                    key={col.id}>
                                                    {col.label}
                                                </CustomTableCell>
                                            ))}
                                        </TableRow>
                                    </TableHead>
                                    <TableBody className="bg-white"
                                        style={{
                                            height: "auto",
                                            position: "relative",
                                        }}>
                                        {listParticipacionesCliente.map((participacion, key) => {
                                            return (
                                                <TableRow
                                                    key={key}
                                                    style={{
                                                        width: '100%',
                                                        backgroundColor: '#FFF'
                                                    }}>
                                                    <RowParticipacionCliente
                                                        participacion={participacion}
                                                    />
                                                </TableRow>
                                            );
                                        })}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </div>
                    )
            }
        </CustomModal>
    )
}
