import { CustomModal } from "@ui/CustomModal/CustomModal";
import { UserForm } from "./UserForm/UserForm";
import { ConfigurePermits } from "./ConfigurePermits/ConfigurePermits";
import { useModal } from "@global/hooks/useModal";
import { IModalPropsComponent } from "@global/interface/modals.interface";

export const UserManage = ({ onClose, open }: IModalPropsComponent) => {

  const modalPermission = useModal();

  const handleClose = () => {
    modalPermission.closeModal();
    onClose();
  }

  return (
    <CustomModal onClose={onClose} open={open} width={modalPermission.open ? "854px" : "626px"}>
      {modalPermission.open ? (
        <ConfigurePermits closePermissions={handleClose} />
      ) : (
        <UserForm openConfigurePermits={modalPermission.openModal} />
      )}
    </CustomModal>
  );
};
