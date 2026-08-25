import { ProfileCircleIcon } from "@global/icons";

interface Props {
  openNewOfficer: () => void;
}

export const AssignOfficer = ({ openNewOfficer }:Props) => {
  return (
    <button
      className="bg-[#E3CD0A] rounded-[5px] flex items-center justify-center w-7 h-[34px]"
      onClick={openNewOfficer}
    >
      <ProfileCircleIcon className="text-white text-[16px]" />
    </button>
  );
};
