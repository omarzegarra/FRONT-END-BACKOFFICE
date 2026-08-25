"use client";

import { useState } from "react";
import { ICustodyLetter, IValuesCustodyLetter } from "../../../interfaces/response/custody-letter.interface";
import { useModal } from "@global/hooks/useModal";
import { useRegisterLetterProvider } from "../../register-letters/providers/RegisterLetterProvider";
import { useUploadFileValue } from "modules/values/hooks/useUploadFileValue";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useEditNumber = (data: ICustodyLetter) => {
  const [currentValue, setCurrentValue] = useState<IValuesCustodyLetter>(null);
  const [documentViewer, setDocumentViewer] = useState(false);
  const [uploadInvoices, setUploadInvoices] = useState(false);
  const [commentsStatus, setCommentsStatus] = useState(false);
  const [editNumber, setEditNumber] = useState(false);
  const [isOpenManagementHistory, setIsOpenManagementHistory] = useState(false);

  const sendLetter = useModal();
  const filePreview = useModal();
  const fileUploadValueModal = useModal();

  const handleCloseEditNumber = () => {
    setEditNumber(false);
    setCurrentValue(null);
  };

  const handleCloseManagementHistory = () => {
    setIsOpenManagementHistory(false);
    setCurrentValue(null);
  };

  const handleOpenManagementHistory = (value: IValuesCustodyLetter) => {
    setIsOpenManagementHistory(true);
    setCurrentValue(value);
  };

  const handleOpenEditNumber = (value: IValuesCustodyLetter) => {
    setEditNumber(true);
    setCurrentValue(value);
  };

  const handleOpenUploadInvoices = () => {
    setUploadInvoices(true);
  };

  const handleCloseUploadInvoices = () => {
    setUploadInvoices(false);
  };

  const handelOpenDocumentViewer = () => {
    setDocumentViewer(true);
  };

  const handleCloseDocumentViewer = () => {
    setDocumentViewer(false);
  };

  const handleOpenCommentsStatus = (value: IValuesCustodyLetter) => {
    setCommentsStatus(true);
    setCurrentValue(value);
  };

  const handleCloseCommentsStatus = () => {
    setCurrentValue(null);
    setCommentsStatus(false);
  };

  const handleOpenFilePreview = (value: IValuesCustodyLetter) => {
    filePreview.openModal();
    setCurrentValue(value);
  };

  const handleOpenUploadFileValue = (value: IValuesCustodyLetter) => {
    fileUploadValueModal.openModal();
    setCurrentValue(value);
  };

  const handleCloseUploadFileValue = () => {
    setCurrentValue(null);
    fileUploadValueModal.closeModal();
  };

  const user = useAuthStore((state) => state.user);

  const { file, onResetUploadFile } = useRegisterLetterProvider();
  const { isPendingUploadFile, uploadFileValueMutation } = useUploadFileValue(onResetUploadFile, true);

  const handleUploadFileValue = async () => {
    const formData = new FormData();
    formData.append("file", file);


    await uploadFileValueMutation({
      params: {
        codCarta: currentValue.letterValueCode,
        codEmpresa: data.companyCode,
        codValor: currentValue.valueCode,
        usuLog: user
      },
      body: formData,
    });
  };

  return {
    editNumber,
    handleCloseEditNumber,
    handleOpenEditNumber,
    uploadInvoices,
    handleOpenUploadInvoices,
    handleCloseUploadInvoices,
    documentViewer,
    handelOpenDocumentViewer,
    handleCloseDocumentViewer,
    commentsStatus,
    handleOpenCommentsStatus,
    handleCloseCommentsStatus,
    currentValue,
    isOpenManagementHistory,
    handleCloseManagementHistory,
    handleOpenManagementHistory,
    sendLetter,
    filePreview,
    handleOpenFilePreview,
    fileUploadValueModal: {
      ...fileUploadValueModal,
      openModal: handleOpenUploadFileValue,
      closeModal: handleCloseUploadFileValue
    },
    handleUploadFileValue,
    isPendingUploadFile
  };
};
