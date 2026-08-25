import React, { useEffect, useMemo, useState } from 'react'
import { FilePreview2 } from '@ui/Atoms/FilePreview/FilePreview2';
import { IModals } from '@global/interface/modals.interface';
import { downloadVoucher, getDepositPreviewUrl } from '../../services/client-fundexp.service';

interface ModalShowDepositDoc {
  depositId: number;
  fileName: string;
  modalShowDepositDoc: IModals;
}

export const ModalPreviewDeposit = ({ depositId, fileName, modalShowDepositDoc }: ModalShowDepositDoc) => {
  const { open, closeModal } = modalShowDepositDoc;
  const [docxBlob, setDocxBlob] = useState<Blob>();

  const fileExt = fileName?.split('.').pop();
  const isDocx = fileExt?.toLowerCase() === 'docx' || fileExt?.toLowerCase() === 'doc';

  const fileUrl = useMemo(() => {
    if (!open) return '';
    return getDepositPreviewUrl(depositId);
  }, [open, depositId]);

  // Google Docs Viewer no puede leer este endpoint porque requiere el token
  // Bearer del usuario, así que para .docx se trae el blob autenticado y se
  // renderiza localmente (ver FilePreview2).
  useEffect(() => {
    if (!open || !isDocx) {
      setDocxBlob(undefined);
      return;
    }

    let cancelled = false;
    downloadVoucher(depositId).then(({ data }) => {
      if (!cancelled) setDocxBlob(data);
    });

    return () => {
      cancelled = true;
    };
  }, [open, isDocx, depositId]);

  return (
    <FilePreview2
      open={open}
      handleClose={closeModal}
      fileUrl={fileUrl}
      fileExt={fileExt}
      file={isDocx ? docxBlob : undefined}
    />
  );
}
