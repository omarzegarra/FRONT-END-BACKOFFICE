import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useModal } from "@global/hooks/useModal";
import { useState } from "react";
import { useGetTypePatrimonies } from "../../hooks/useGetTypePatrimonies";
import { ITypePatrimonies } from "../../interface/type-patrimonies.interface";
import { useDeleteTypePatrimonies } from "../../hooks/useDeleteTypePatrimonies";

export const useActiveTypeTable = () => {
  const [currentItem, setCurrentItem] = useState<ITypePatrimonies>(null);

  const modalRegister = useModal();
  const modalDelete = useModal();
  const modalDetails = useModal();

  const handleRegister = () => {
    modalRegister.openModal();
    setCurrentItem(null);
  }

  const handleOpenModalDetails = (data: ITypePatrimonies) => {
    modalDetails.openModal();
    setCurrentItem(data);
  };

  const handleOpenModalUpdate = (data: ITypePatrimonies) => {
    modalRegister.openModal();
    setCurrentItem(data);
  };

  const handleCloseModalUpdate = () => {
    modalRegister.closeModal();
    setCurrentItem(null);
  };

  const handleOpenModalDelete = (data: ITypePatrimonies) => {
    modalDelete.openModal();
    setCurrentItem(data);
  };

  const handleCloseModalDelete = () => {
    modalDelete.closeModal();
    setCurrentItem(null);
  };

  const { dataTypePatrimonies, isFetchingTypePatrimonies } = useGetTypePatrimonies();

  const { onDeleteTypePatrimony } = useDeleteTypePatrimonies();

  const handleDeleteTypePatrimony = async() => {
    await onDeleteTypePatrimony(currentItem.code).then(() => {
      handleCloseModalDelete();
    })
  }

  const { parentRef, virtualizer } = useVirtualizedRows({
    items: dataTypePatrimonies,
    estimateSize: 200,
  });

  return {
    parentRef,
    virtualizer,
    modalRegister: {
      ...modalRegister,
      closeModal: handleCloseModalUpdate,
    },
    modalDelete: {
      ...modalDelete,
      closeModal: handleCloseModalDelete,
      openModal: handleOpenModalDelete,
    },
    modalDetails: {
      ...modalDetails,
      openModal: handleOpenModalDetails,
    },
    handleOpenModalUpdate,
    handleCloseModalUpdate,
    currentItem,
    dataTypePatrimonies,
    isFetchingTypePatrimonies,
    handleRegister,
    handleDeleteTypePatrimony
  };
};
