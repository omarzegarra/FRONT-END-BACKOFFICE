// CustomSwitch.js
import { Switch, styled } from "@mui/material";
import { ConfirmationModal } from "@ui/Atoms/ConfirmationModal/ConfirmationModal";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useState } from "react";
import { useSwitchChangeStatus } from "./useSwitchChangeStatus";

const CustomSwitch = styled(Switch)(({ theme, checked }) => ({
  width: 128,
  height: 30,
  padding: 0,
  "& .MuiSwitch-switchBase": {
    position: "relative",
    padding: 0,
    "&.Mui-checked": {
      color: "#fff",
      transform: "translateX(434%)",
      "& + .MuiSwitch-track": {
        opacity: 0,
        backgroundColor: "#000",
      },
    },
  },
  "& .MuiSwitch-thumb": {
    width: 24,
    height: 24,
    backgroundColor: checked ? "#777EA0" : "#1164E7",
  },
  "& .MuiSwitch-track": {
    opacity: 0,
    backgroundColor: "#000",
    borderRadius: 20,
  },
}));

interface Props {
  status: boolean;
  userId: number;
}

export const SwitchChangeStatus = ({ status, userId }: Props) => {
  const [checked, setChecked] = useState(!status);
  const [openAlertMessage, setOpenAlertMessage] = useState(false);

  const {
    isPendingDisabled,
    onDisabledStatus,
    setUserId,
    isPendingEnable,
    onEnableStatus,
  } = useSwitchChangeStatus();

  const handleChangeStatus = async () => {
    await setUserId(userId);

    if (checked) {
      await onEnableStatus();
      setOpenAlertMessage(false);
      setChecked(false);
      return;
    }
    setOpenAlertMessage(true);
  };

  const confirmDisabledStatus = async () => {
    await onDisabledStatus();
    setChecked(true);
    setOpenAlertMessage(false);
  };

  const cancelDisabledStatus = () => {
    setOpenAlertMessage(false);
  };

  return (
    <>
      {openAlertMessage && (
        <CustomModal open={openAlertMessage} onClose={cancelDisabledStatus}>
          <ConfirmationModal
            handleNextStep={confirmDisabledStatus}
            handlePrevStep={cancelDisabledStatus}
            message="¿Estás seguro de Inhabilitar al usuario código 121212?"
            isPending={isPendingDisabled}
          />
        </CustomModal>
      )}
      <div
        className={`bg-[#F3F3FA] px-[5px] py-[3px] border-[1.4px] rounded-[20px] ${
          !checked ? "border-blue-200" : "border-gray-50"
        } transition-all duration-300 w-fit relative`}
      >
        <span
          className={`absolute ${
            checked ? "left-3 text-gray-50" : "right-5 blue-400"
          } top-1/2 translate-y-[-50%] font-bold text-xs`}
        >
          {!checked ? "Habilitado" : "Deshabilitado"}
        </span>
        <CustomSwitch checked={checked} onChange={handleChangeStatus} />
      </div>
    </>
  );
};
