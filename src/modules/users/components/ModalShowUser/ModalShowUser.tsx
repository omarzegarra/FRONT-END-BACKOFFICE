import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalShowUser } from "./useModalShowUser";
import { ProfileUser } from "./ProfileUser/ProfileUser";
import { ListPermits } from "./ListPermits/ListPermits";
import { IModalPropsComponent } from "@global/interface/modals.interface";

interface Props extends IModalPropsComponent {
  openEditProfile: () => void;
}

export const ModalShowUser = ({ open, onClose, openEditProfile }: Props) => {
  const { handleClosePermits, handleOpenPermits, showPermits } =
    useModalShowUser();

  const closeModal = () => {
    handleClosePermits();
    onClose();
  };

  const openEditProfileModal = () => {
    openEditProfile();
    closeModal();
  };

  return (
    <>
      <CustomModal
        open={open}
        onClose={closeModal}
        width={showPermits ? "854px" : "626px"}
      >
        {!showPermits && (
          <ProfileUser
            openListPermits={handleOpenPermits}
            openEditProfile={openEditProfileModal}
          />
        )}
        {showPermits && <ListPermits prevStep={handleClosePermits} closeModal={closeModal} />}
      </CustomModal>
    </>
  );
};
