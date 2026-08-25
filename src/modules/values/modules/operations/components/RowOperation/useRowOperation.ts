import { useModal } from "@global/hooks/useModal";
import { IValuesCustodyLetter, SelectedCodes } from "modules/values/interfaces/response/custody-letter.interface";
import { useState } from "react";

export const useRowOperation = () => {
  const [currentValue, setCurrentValue] = useState<IValuesCustodyLetter>(null);

  const [selectedCodes, setSelectedCodes] = useState<SelectedCodes>(null);

  const [open, setOpen] = useState(false);

  const documentViewer = useModal();
  const commentsStatus = useModal();
  const managementHistory = useModal();
  const editNumber = useModal();
  const massiveIndividual = useModal();
  const filePreview = useModal();

  const handleOpenManagementHistory = (value: IValuesCustodyLetter) => {
    managementHistory.openModal();
    setCurrentValue(value);
  };
  
  const handleOpenEditNumber = (value: IValuesCustodyLetter) => {
    editNumber.openModal();
    setCurrentValue(value);
  };

  
  const handleOpenCommentsStatus = (value: IValuesCustodyLetter) => {
    commentsStatus.openModal();
    setCurrentValue(value);
  };

  const handleOpenMassiveIndividual = (value: IValuesCustodyLetter) => {
    massiveIndividual.openModal();
    setCurrentValue(value);
  };

  const handleOpenFilePreview = (value: IValuesCustodyLetter) => {
    filePreview.openModal();
    setCurrentValue(value);
  };

  return {
    documentViewer,
    commentsStatus,
    editNumber,
    managementHistory,
    handleOpenManagementHistory,
    handleOpenEditNumber,
    handleOpenCommentsStatus,
    currentValue,
    selectedCodes,
    setSelectedCodes,
    open,
    setOpen,
    massiveIndividual,
    handleOpenMassiveIndividual,
    filePreview,
    handleOpenFilePreview
  };
};
