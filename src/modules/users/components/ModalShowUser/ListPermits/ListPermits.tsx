import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { useListPermits } from "./useListPermits";
import { Skeleton } from "@mui/material";
import { LocalElementSelect } from "@ui/Atoms/LocalElementSelect/LocalElementSelect";
import { LocalPagination } from "@ui/Atoms/LocalPagination/LocalPagination";
import { TablePermissions } from "../../TablePermissions/TablePermissions";

interface Props {
  prevStep: () => void;
  closeModal: () => void;
}

export const ListPermits = ({ prevStep, closeModal }: Props) => {
  const {
    control,
    dataPermissions,
    isFetchingPermissions,
    dataModules,
    isFetchingModules,
    size,
    totalElements,
    page,
    totalPages,
    setPage,
    setSize,
  } = useListPermits();

  return (
    <>
      <div className="flex flex-col pt-[40px] gap-y-5 lg:pt-0 mb-8 lg:mr-14 lg:flex-row lg:justify-between lg:items-center">
        <h3 className="font-bold text-[20px] text-center text-blue-400 2xl:text-[32px] lg:text-start">
          Listado de permisos
        </h3>
        <div className="lg:w-[284px]">
          {isFetchingModules ? (
            <Skeleton variant="rectangular" width="100%" height={48} />
          ) : (
            <CustomSelectForms
              name="module"
              control={control}
              label="Módulo"
              options={dataModules}
              width="100%"
            />
          )}
        </div>
      </div>
      {isFetchingPermissions ? (
        <Skeleton className="mt-8 mb-6" variant="rectangular" height={200} />
      ) : (
        <TablePermissions
          permission={dataPermissions}
        />
      )}
      <div className="flex justify-between mt-5">
        {isFetchingPermissions ? (
          <Skeleton variant="rectangular" height={48} width={200} />
        ) : (
          <LocalElementSelect
            onChangeSelect={setSize}
            size={size}
            totalElement={totalElements}
          />
        )}
        {isFetchingPermissions ? (
          <Skeleton variant="rectangular" height={48} width={200} />
        ) : (
          <LocalPagination
            currentPage={page}
            totalPages={totalPages}
            onPagination={setPage}
          />
        )}
      </div>

      <div className="grid grid-cols-1 gap-y-1.5 mt-[30px]">
        <button
          className="btn-white-blue !text-base h-[44px] lg:h-[58px] lg:!text-xl lg:w-[400px] lg:mx-auto"
          onClick={prevStep}
        >
          Volver
        </button>
      </div>
    </>
  );
};
