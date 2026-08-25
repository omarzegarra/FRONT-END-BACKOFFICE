import { CancelCircleIcon, EyeIcon, PencilEditIcon } from "@global/icons";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";
import { DownloadIcon } from "@global/icons/DownloadIcon";
import AttachFileIcon from "@global/icons/AttachFileIcon";
import { PdfIcon } from "@global/icons/PdfIcon";
import SearchFileIcon from "@global/icons/SearchFileIcon";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { IconButton, TableRow, Tooltip } from "@mui/material";
import { IRescueRow } from "../../interfaces/redemptions.interface";

interface RedemptionsTableProps {
  rescues: IRescueRow[];
  loading: boolean;
  canCreate: boolean;
  canFuncionarioOrLegal: boolean;
  onOpenRegister: (codigoRescate?: number) => void;
  onUpdateStatus: (codigoRescate: number, status: number, observation?: string) => void;
  onConfirmCancel: (codigoRescate: number) => void;
  onOpenReview: (codigoRescate: number) => void;
  onGeneratePdf: (codigoRescate: number) => void;
  onDownloadSigned: (codigoRescate: number, extension?: string) => void;
  onOpenUpload: (codigoRescate: number) => void;
  onOpenViewer: (row: IRescueRow) => void;
}

export const RedemptionsTable = ({
  rescues,
  loading,
  canCreate,
  canFuncionarioOrLegal,
  onOpenRegister,
  onUpdateStatus,
  onConfirmCancel,
  onOpenReview,
  onGeneratePdf,
  onDownloadSigned,
  onOpenUpload,
  onOpenViewer,
}: RedemptionsTableProps) => {
  return (
    <CustomTableContainer
      data={rescues}
      classNameTable='overflow-hidden rounded-2xl'
    >
      <CustomTableHead>
        <TableRow>
          <CustomTableCell
            align='center'
            className='text-white !font-medium'
            sx={{ width: '90px', minWidth: '90px', maxWidth: '110px', whiteSpace: 'nowrap' }}
          >
            Código
          </CustomTableCell>
          <CustomTableCell align='center' className='text-white !font-medium'>Fecha/hora registro</CustomTableCell>
          <CustomTableCell align='center' className='text-white !font-medium'>Fecha ejecución</CustomTableCell>
          <CustomTableCell align='center' className='text-white !font-medium'>Partícipe</CustomTableCell>
          <CustomTableCell align='center' className='text-white !font-medium'>Tipo rescate</CustomTableCell>
          <CustomTableCell align='center' className='text-white !font-medium'>Estado</CustomTableCell>
          <CustomTableCell align='center' className='text-white !font-medium'>Opciones</CustomTableCell>
        </TableRow>
      </CustomTableHead>
      <CustomTableBody>
        {loading && (
          <TableRow><CustomTableCell colSpan={7}>Cargando...</CustomTableCell></TableRow>
        )}
        {!loading && rescues.length === 0 && (
          <TableRow><CustomTableCell colSpan={7}>Sin registros</CustomTableCell></TableRow>
        )}
        {!loading && rescues.map((row) => {
          const canPreApprove = row.estado2 === 1 && canCreate;
          const canGeneratePdf = (row.estado2 === 3 || row.estado3 === 7) && canCreate;
          const canUploadSignedDoc = (row.estado2 === 3 || row.estado3 === 7) && (row.documentoFlag === 0 || row.documentoFlag === 3) && canCreate;
          const canDownloadSignedDoc = (row.estado2 === 3 || row.estado3 === 7) && row.documentoFlag !== 0 && canFuncionarioOrLegal;
          const canViewSignedDoc = row.documentoFlag !== 0;

          return (
            <TableRow key={row.codigoRescate} className='border-t border-gray-100 align-top'>
              <CustomTableCell align='center' sx={{ width: '90px', minWidth: '90px', maxWidth: '110px' }}>
                <div className='flex flex-col items-center'>{row.codigoRescate}</div>
                {((row.estado2 === 1 || row.estado2 === 4) && canCreate) && (
                  <Tooltip title='Modificar solicitud' placement='top'>
                    <IconButton sx={{ color: "#4466FF" }} onClick={() => onOpenRegister(row.codigoRescate)}>
                      <PencilEditIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                  </Tooltip>
                )}
              </CustomTableCell>
              <CustomTableCell align='center'>
                {row.fechaRegistro?.substring(0, 10)}<br />
                {row.fechaRegistro?.substring(10, 19)}<br />
                {row.usuarioRegistro}
              </CustomTableCell>
              <CustomTableCell align='center'>{row.fechaEjecucion}<br />{row.hor_SUS}</CustomTableCell>
              <CustomTableCell align='center'>{row.codigoParticipe} - {row.nombreParticipe}</CustomTableCell>
              <CustomTableCell align='center'>
                {row.tipoRescateNombre}<br />
                {Number(row.tipoRescate) > 1 && <span>Cantidad: {row.cantidad}</span>}
              </CustomTableCell>
              <CustomTableCell align='center'>
                {row.estado1 > 7 && <div>Liq.: {row.estado1Nombre}</div>}
                <div>Ope.: {row.estado2Nombre}</div>
                {row.estado3 > 5 && <div>Leg.: {row.estado3Nombre}</div>}
                {row.observaciones && <div className='text-red-100 mt-1'>Obs: {row.observaciones}</div>}
              </CustomTableCell>
              <CustomTableCell align='center'>
                <div className='flex items-center justify-center gap-3'>
                  {canPreApprove && (
                    <button
                      type='button'
                      onClick={() => onUpdateStatus(row.codigoRescate, 2, "")}
                    >
                      <Tooltip title='Pre-aprobar solicitud' placement='top' arrow>
                        <span>
                          <CheckAproveIcon size={28} iconColor='#12AC59' />
                        </span>
                      </Tooltip>
                    </button>
                  )}

                  {canPreApprove && (
                    <button
                      type='button'
                      onClick={() => onConfirmCancel(row.codigoRescate)}
                    >
                      <Tooltip title='Anular solicitud' placement='top' arrow>
                        <span>
                          <CancelCircleIcon color='#c82b2b' size={28} />
                        </span>
                      </Tooltip>
                    </button>
                  )}

                  <button
                    type='button'
                    onClick={() => onOpenReview(row.codigoRescate)}
                    className='cursor-pointer text-blue-200'
                  >
                    <Tooltip title='Ver solicitud' placement='top' arrow>
                      <span>
                        <EyeIcon />
                      </span>
                    </Tooltip>
                  </button>

                  {canGeneratePdf && (
                    <button
                      type='button'
                      onClick={() => onGeneratePdf(row.codigoRescate)}
                    >
                      <Tooltip title='Generar PDF' placement='top' arrow>
                        <span>
                          <PdfIcon iconColor='#3b0f4f' />
                        </span>
                      </Tooltip>
                    </button>
                  )}

                  {canDownloadSignedDoc && (
                    <button
                      type='button'
                      onClick={() => onDownloadSigned(row.codigoRescate, row.exts01 ?? 'pdf')}
                    >
                      <Tooltip title='Descargar documento firmado' placement='top' arrow>
                        <span>
                          <DownloadIcon fill='#1164e7' size={26} />
                        </span>
                      </Tooltip>
                    </button>
                  )}

                  {canUploadSignedDoc && (
                    <button
                      type='button'
                      onClick={() => onOpenUpload(row.codigoRescate)}
                    >
                      <Tooltip title='Subir PDF' placement='top' arrow>
                        <span>
                          <AttachFileIcon size={28} color='#1164e7' />
                        </span>
                      </Tooltip>
                    </button>
                  )}

                  {canViewSignedDoc && (
                    <button
                      type='button'
                      onClick={() => onOpenViewer(row)}
                    >
                      <Tooltip title='Ver documento rescate' placement='top' arrow>
                        <span>
                          <SearchFileIcon size={24} color='currentColor' />
                        </span>
                      </Tooltip>
                    </button>
                  )}
                </div>
              </CustomTableCell>
            </TableRow>
          );
        })}
      </CustomTableBody>
    </CustomTableContainer>
  );
};
