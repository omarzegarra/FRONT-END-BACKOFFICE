"use client";

import { Dialog, DialogContent, Box } from "@mui/material";
import { useBulkUpload } from "../hooks/useBulkUpload";
import { BulkUploadDropzone } from "../components/BulkUploadDropzone";
import { BulkUploadFileItem } from "../components/BulkUploadFileItem";
import { BulkUploadModalHeader } from "../components/BulkUploadModalHeader";
import { BulkUploadModalFooter } from "../components/BulkUploadModalFooter";
import { BulkUploadPartialErrorModal } from "../components/BulkUploadPartialErrorModal";
import { FILE_ACCEPT, FILE_ACCEPT_DOCUMENTS } from "../constants";
import type { BulkUploadModalProps } from "../interfaces";

export function BulkUploadModalContainer({
  open,
  onClose,
  onSuccess,
  title,
  description,
  variant = "products",
  companySlug,
}: BulkUploadModalProps) {
  const bulkUpload = useBulkUpload(onClose, onSuccess, companySlug, variant);

  return (
    <>
      <Dialog
        open={open}
        onClose={bulkUpload.handleClose}
        PaperProps={{
          sx: {
            width: variant === "documents" ? 720 : 640,
            maxWidth: "95vw",
            borderRadius: "16px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
            overflow: "hidden",
          },
        }}
      >
        <BulkUploadModalHeader
          onClose={bulkUpload.handleClose}
          title={title}
          description={description}
        />

        <DialogContent sx={{ px: 4, pt: 2, pb: 4 }}>
          <input
            ref={bulkUpload.inputRef}
            type="file"
            multiple={variant !== "documents"}
            accept={variant === "documents" ? FILE_ACCEPT_DOCUMENTS : FILE_ACCEPT}
            onChange={bulkUpload.handleInputChange}
            style={{ display: "none" }}
          />

          <BulkUploadDropzone
            variant={variant}
            isDragging={bulkUpload.isDragging}
            onFileSelect={() => bulkUpload.inputRef.current?.click()}
            onDrop={bulkUpload.handleDrop}
            onDragOver={bulkUpload.handleDragOver}
            onDragLeave={bulkUpload.handleDragLeave}
            onDownloadTemplate={bulkUpload.handleDownloadTemplate}
          />

          {bulkUpload.files.length > 0 && (
            <Box sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 2 }}>
              {bulkUpload.files.map((item) => (
                <BulkUploadFileItem
                  key={item.id}
                  item={item}
                  onRemove={bulkUpload.handleRemoveFile}
                />
              ))}
            </Box>
          )}
        </DialogContent>

        <BulkUploadModalFooter
          canUpload={bulkUpload.files.length > 0}
          isUploading={bulkUpload.isUploading}
          onCancel={bulkUpload.handleClose}
          onUpload={bulkUpload.handleUpload}
        />
      </Dialog>

      <BulkUploadPartialErrorModal
        open={bulkUpload.showPartialError}
        onClose={() => bulkUpload.setShowPartialError(false)}
        onDownloadReport={bulkUpload.handleDownloadErrorReport}
        successCount={bulkUpload.errorSummary.successCount}
        errorCount={bulkUpload.errorSummary.errorCount}
        errors={bulkUpload.errorSummary.errors}
        showDownloadButton={bulkUpload.errorSummary.showDownloadButton}
      />
    </>
  );
}
