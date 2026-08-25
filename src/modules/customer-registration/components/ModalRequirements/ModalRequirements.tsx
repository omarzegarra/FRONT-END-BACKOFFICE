import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalRequirements } from "./useModalRequirements";
import { Skeleton } from "@mui/material";
import { HeaderRequirements } from "./ui/HeaderRequirements";
import { StatusRequirement } from "./ui/StatusRequirement";
import { ListRequirements } from "./ui/ListRequirements";
import { IModalPropsComponent } from "@global/interface/modals.interface";

interface ModalRequirementsProps extends IModalPropsComponent {
  module: "operations-management" | "complince-management" | "card-management";
}

export const ModalRequirements = ({
  open,
  onClose,
  module,
}: ModalRequirementsProps) => {
  const {
    dataCustomer,
    isFetchingCustomer,
    onPrecedentCustomer,
    listRequirements,
    isPendingRequirements,
  } = useModalRequirements();
  return (
    <CustomModal
      className="!p-0"
      width="890px"
      open={open}
      onClose={onClose}
      classNameButton="z-[996] top-2 right-4"
    >
      {isFetchingCustomer ? (
        <div className="w-full !h-36 animate-pulse bg-gray-100" />
      ) : (
        <HeaderRequirements
          customer={dataCustomer}
          onPrecedentCustomer={onPrecedentCustomer}
          module={module}
        />
      )}
      <div className="px-7 py-4">
        {isFetchingCustomer || isPendingRequirements ? (
          <div className="w-full flex flex-col gap-5 animate-pulse">
            <div className="flex flex-col items-center justify-center bg-gray-100">
              <div className="w-1/3 !h-16 bg-gray-100" />
              <div className="w-full !h-16 mt-5 bg-gray-100" />
            </div>
            <div className="w-full !h-36 bg-gray-100" />
          </div>
        ) : (
          <>
            <StatusRequirement
              requirements={listRequirements}
              status={dataCustomer?.statusDescription ?? ""}
              exception={dataCustomer.exception}
            />

            <ListRequirements requirements={listRequirements} />
          </>
        )}
      </div>
    </CustomModal>
  );
};
