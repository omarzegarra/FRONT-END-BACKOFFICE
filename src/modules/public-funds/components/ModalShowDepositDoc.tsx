import React, { useMemo } from 'react'
import { getDepositPreviewUrl } from '../modules/subscription/services/subscription.service';
import { FilePreview2 } from '@ui/Atoms/FilePreview/FilePreview2';
import { IModals } from '@global/interface/modals.interface';
import { IPublicFundSubscriptionDeposit } from 'modules/public-funds/interfaces/public-funds.interface';

interface ModalShowDepositDoc {
  deposit: IPublicFundSubscriptionDeposit;
  modalShowDepositDoc: IModals;
}

export const ModalShowDepositDoc = ({ deposit, modalShowDepositDoc }: ModalShowDepositDoc) => {
  const { open, closeModal } = modalShowDepositDoc;

  const fileUrl = useMemo(() => {
    if (!open) return '';
    return getDepositPreviewUrl({
      codDeposito: deposit.codigoDeposito,
      codRegistro: deposit.codRegistro,
      fileExt: deposit.fileExt,
    });
  }, [open, deposit]);

  return (
    <FilePreview2
      open={open}
      handleClose={closeModal}
      fileUrl={fileUrl}
    />
  );
}
