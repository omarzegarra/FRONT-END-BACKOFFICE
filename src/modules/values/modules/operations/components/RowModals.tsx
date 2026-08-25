import { ModalCommentsStatus } from "@ui/Atoms/ModalCommentsStatus/ModalCommentsStatus";
import { ModalManagementHistory } from "@ui/Atoms/ModalManagementHistory/ModalManagementHistory";
import { ModalEditNumber } from "modules/values/components/ModalEditNumber/ModalEditNumber";
import { DocumentViewer } from "../../custody/components/DocumentViewer/DocumentViewer";
import { MassiveIndividual } from "./MassiveIndividual/MassiveIndividual";
import { FilePreview } from "@ui/Atoms/FilePreview/FilePreview";
import { ICustodyLetter, IValuesCustodyLetter, SelectedCodes } from "modules/values/interfaces/response/custody-letter.interface";
import { IModals } from "@global/interface/modals.interface";


interface IRowModalsProps {
  data: ICustodyLetter;
  selectedCodes: SelectedCodes;
  currentValue: IValuesCustodyLetter;
  modals: {
    commentsStatus: Partial<IModals>;
    managementHistory: Partial<IModals>
    editNumber: Partial<IModals>
    documentViewer: Partial<IModals>
    massiveIndividual: Partial<IModals>
    filePreview: Partial<IModals>
  }
}

export const RowModals = ({data, selectedCodes, currentValue, modals}: IRowModalsProps) => {

  const { commentsStatus, documentViewer, editNumber, filePreview, managementHistory, massiveIndividual } = modals;

  return (
    <>
      {commentsStatus.open && (
        <ModalCommentsStatus
          codes={selectedCodes}
          currentValue={currentValue}
          open={commentsStatus.open}
          onClose={commentsStatus.closeModal}
          queryName="get-custody"
        />
      )}
      {managementHistory.open && (
        <ModalManagementHistory
          codes={selectedCodes}
          currentValue={currentValue}
          open={managementHistory.open}
          onClose={managementHistory.closeModal}
        />
      )}
      {editNumber.open && (
        <ModalEditNumber
          codes={selectedCodes}
          open={editNumber.open}
          currentValue={currentValue}
          username={data.nameCustomer}
          handleClose={editNumber.closeModal}
          isEditable={false}
        />
      )}
      {documentViewer.open && (
        <DocumentViewer
          codes={selectedCodes}
          open={documentViewer.open}
          onClose={documentViewer.closeModal}
        />
      )}
      {massiveIndividual.open && (
        <MassiveIndividual
          open={massiveIndividual.open}
          onClose={massiveIndividual.closeModal}
          letter={data}
          value={currentValue}
        />
      )}
      {filePreview.open && (
        <FilePreview
          open={filePreview.open}
          handleClose={filePreview.closeModal}
          fileUrl={currentValue.uriUploadFile}
        />
      )}
    </>
  );
};
