import { IModalPropsComponent } from "@global/interface/modals.interface";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalObservationsFile } from "./useModalObservationsFile";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { TableRow } from "@mui/material";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { FilePreview } from "@ui/Atoms/FilePreview/FilePreview";
import { DocumentTextIcon, EyeIcon } from "@global/icons";

export const ModalObservationsFile = ({
  onClose,
  open,
}: IModalPropsComponent) => {
  const {
    data,
    isFetching,
    onDownloadFile,
    onShowFile,
    fileUrl,
    modalPreviewFile,
  } = useModalObservationsFile();

  return (
    <CustomModal onClose={onClose} open={open}>
      {modalPreviewFile.open && (
        <FilePreview
          open={modalPreviewFile.open}
          handleClose={modalPreviewFile.closeModal}
          fileUrl={fileUrl}
        />
      )}
      <h2 className="modal-title text-center my-4">Archivos de Observación</h2>
      {isFetching ? (
        <div className="animate-pulse w-full h-80 bg-gray-50" />
      ) : (
        <CustomTableContainer data={data}>
          <CustomTableHead>
            <TableRow>
              <CustomTableCell align="center">Archivo</CustomTableCell>
              <CustomTableCell align="center">Acciones</CustomTableCell>
            </TableRow>
          </CustomTableHead>
          <CustomTableBody>
            {data.map((item) => (
              <TableRow key={item.idFile}>
                <CustomTableCell>
                  <p className="font-medium">{item.filename}</p>
                  <b className="text-xs text-gray-50">{item.creationDate}</b>
                </CustomTableCell>
                <CustomTableCell align="center">
                  <div className="flex items-center gap-2 justify-center">
                    <button
                      type="button"
                      onClick={() => onDownloadFile(item.idFile)}
                    >
                      <DocumentTextIcon className="text-blue-400" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onShowFile(item.idFile)}
                    >
                      <EyeIcon className="text-blue-400" />
                    </button>
                  </div>
                </CustomTableCell>
              </TableRow>
            ))}
          </CustomTableBody>
        </CustomTableContainer>
      )}
    </CustomModal>
  );
};
