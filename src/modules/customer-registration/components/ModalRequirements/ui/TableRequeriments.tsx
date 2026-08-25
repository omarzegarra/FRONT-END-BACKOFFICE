import {
  DocumentDownloadIcon,
  DocumentUploadIcon,
  EyeIcon,
} from "@global/icons";
import { TableRow } from "@mui/material";
import { IListRequirements } from "modules/customer-registration/interface/customer-requirements.interface";
import { useTableRequeriments } from "../hooks/useTableRequeriments";
import { FilePreview } from "@ui/Atoms/FilePreview/FilePreview";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { ModalEditDocumentReq } from "./ModalEditDocumentReq";

interface TableRequerimentsProps {
  requirements: IListRequirements[];
}

export const TableRequeriments = ({ requirements }: TableRequerimentsProps) => {
  const {
    fileUrl,
    handleDownloadDocument,
    handleOpenDocument,
    showPDF,
    dateFormater,
    isDisabled,
    editingRequirement,
    handleCloseEditModal,
    handleOpenEditModal,
    handleUploadDocument,
    customer,
    isMasiveUpload,
    isUploadingDocument,
  } = useTableRequeriments();

  return (
    <>
      {showPDF.open && (
        <FilePreview
          handleClose={showPDF.closeModal}
          open={showPDF.open}
          fileUrl={fileUrl}
        />
      )}

      {editingRequirement && (
        <ModalEditDocumentReq
          open={!!editingRequirement}
          onClose={handleCloseEditModal}
          handleUpload={handleUploadDocument}
          isMasiveUpload={isMasiveUpload}
          isUploading={isUploadingDocument}
        />
      )}

      <CustomTableContainer classNameTable="table-auto" data={requirements}>
        <CustomTableBody>
          {requirements?.map((requirement, index) => (
            <TableRow key={index}>
              <CustomTableCell>
                <div className="flex flex-col gap-y-1">
                  <div className="flex items-center gap-2">
                    <small className="font-bold text-gray-500">
                      {requirement?.informationTypeDocument ?? ""}
                    </small>
                    {requirement?.optional && (
                      <span className="text-xs font-medium bg-amber-100 text-amber-700 border border-amber-300 rounded-full px-2 py-0.5">
                        Excepción
                      </span>
                    )}
                  </div>
                  {requirement?.description || "--"}
                </div>
              </CustomTableCell>
              <CustomTableCell align="center">
                <span className="text-blue-400 bg-skyblue-250 p-[10px] rounded block w-max">
                  {dateFormater(requirement?.attachmentDate)}
                </span>
              </CustomTableCell>
              <CustomTableCell align="center">
                <button
                  type="button"
                  onClick={() => handleOpenDocument(requirement)}
                  disabled={isDisabled(requirement)}
                  className="cursor-pointer disabled:cursor-not-allowed"
                >
                  <EyeIcon className="text-[#8C8B8C]" />
                </button>
              </CustomTableCell>
              <CustomTableCell align="center" className="border-b-0"> {/* opcional: quita la línea bajo la celda */}
                <button
                  type="button"
                  onClick={() => handleDownloadDocument(requirement)}
                  disabled={isDisabled(requirement)}
                  className="relative flex items-center justify-center p-2 w-10 h-10 cursor-pointer rounded bg-blue-200 text-white disabled:bg-[#D9D9D9] disabled:cursor-not-allowed"
                >
                  <DocumentDownloadIcon className="w-5 h-5" />
                  {(requirement.active === 0 || requirement.active === 0) && (
                    <span
                      className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500
                                ring-1 ring-white"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </CustomTableCell>
              {customer.module === "card-management" && (
                <CustomTableCell align="center">
                  <button
                    type="button"
                    className="flex items-center justify-center p-[10px] cursor-pointer rounded bg-green-100 text-white gap-x-[10px] disabled:bg-[#D9D9D9] disabled:cursor-not-allowed"
                    onClick={() => handleOpenEditModal(requirement)}
                    disabled={!requirement.isEditable}
                  >
                    <DocumentUploadIcon />
                  </button>
                </CustomTableCell>
              )}
            </TableRow>
          ))}
        </CustomTableBody>
      </CustomTableContainer>
    </>
  );
};
