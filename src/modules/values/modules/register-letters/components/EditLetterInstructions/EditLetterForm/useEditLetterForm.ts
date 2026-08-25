import { useRouter } from "next/navigation";
import { useState } from "react";

export const useEditLetterForm = () => {
  const [openModal, setOpenModal] = useState(false);
  const [openModalReport, setOpenModalReport] = useState(false);

  const router = useRouter();

  const handleToggleModal = () => {
    setOpenModal((prev) => !prev);
  };

  const handleToggleModalReport = () => {
    setOpenModalReport((prev) => !prev);
  };

  const redirectToLetter = () => {
    router.push(`/intranet/agente-de-bolsa/mantenimiento-valores`);
  };

  return {
    openModal,
    openModalReport,
    handleToggleModal,
    handleToggleModalReport,
    redirectToLetter
  };
};
