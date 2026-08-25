import { IModalPropsComponent } from "@global/interface/modals.interface";
import { TableRow } from "@mui/material";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { IFileApproveCompliance } from '../../customer-registration/modules/compliance-management/interface/filesApprove.interface';
import { FileIcon } from "@global/icons";

interface ModalOpenFileApproveCompliance extends IModalPropsComponent {
  titleMessage?: string;
  files: IFileApproveCompliance[]
}
export const ModalOpenFileApproveCompliance = ({ onClose, open, titleMessage, files }:ModalOpenFileApproveCompliance) => {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
    >
        <>
            <div className='flex flex-col justify-center items-center pt-5'>
                <h3 className='font-medium mt-5 text-sm text-blue-400 lg:text-xl'>
                    {titleMessage}
                </h3>
            </div>
            <CustomTableContainer classNameTable="table-auto" data={files}>
            <CustomTableHead>
              <TableRow>
                <CustomTableCell>URL</CustomTableCell>
                <CustomTableCell>Fecha</CustomTableCell>
                <CustomTableCell>Captura</CustomTableCell>
              </TableRow>
            </CustomTableHead>
            <CustomTableBody>
              {files.map((row) => (
                <TableRow key={row.id}>
                  <CustomTableCell sx={{maxWidth: '350px'}}>
                    {row.filename}
                  </CustomTableCell>
                  <CustomTableCell>
                    {row.fechaCreacion}
                  </CustomTableCell>
                  <CustomTableCell>
                    <a
                      href={row.url}
                      target="_blank" className="flex items-center gap-2">
                        <FileIcon className="text-blue-400" />
                      </a>
                  </CustomTableCell>
                </TableRow>
              ))}
            </CustomTableBody>
          </CustomTableContainer>
        </>
      {/* <ConfirmationModal handleNextStep={handleSendSignature} handlePrevStep={onClose}  message={titleMessage} /> */}
    </CustomModal>
  )
}