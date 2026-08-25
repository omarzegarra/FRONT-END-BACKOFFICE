import { PencilIcon } from "@global/icons";

interface Props {
  openModalEditUser: () => void;
}

export const EditUser = ({ openModalEditUser }:Props) => {
  return (
    <button
      className="bg-blue-200 rounded-[5px] flex items-center justify-center w-7 h-[34px] hover:bg-[#B6D9FF] transition-all duration-300"
      onClick={openModalEditUser}
    >
      <PencilIcon className="text-white text-sm" />
    </button>
  );
};
