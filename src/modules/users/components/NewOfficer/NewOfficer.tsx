import { Skeleton } from "@mui/material";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomSearchSelectForms } from "@ui/Atoms/CustomSearchSelectForm/CustomSearchSelectForms";
import { CustomMultipleSelect } from "@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useNewOfficer } from "./useNewOfficer";
import { ListOfficer } from "./ListOfficer/ListOfficer";
import { IModalPropsComponent } from "@global/interface/modals.interface";
import { InfoCircleIcon } from "@global/icons";


export const NewOfficer = ({ onClose, open }: IModalPropsComponent) => {
  const {
    control,
    handleSubmit,
    onSubmit,
    dataCompany,
    isFetchingCompany,
    listOfficer,
    deleteOfficer,
    dataOfficer,
    isFetchingOfficer,
    onRegisterOfficer,
    isPendingRegisterOfficer,
    dataOfficerById,
    isFetchingOfficerById,
    isCopyMode,
    toggleMode,
    controlCopy,
    handleSubmitCopy,
    onSubmitCopy,
    dataUsers,
    isFetchingUsers,
    isFetchingOfficersToCopy,
    selectedOfficersCount,
    officersCopyCount,
    isOfficersCopyFetched,
  } = useNewOfficer();

  return (
    <CustomModal onClose={onClose} open={open} width="854px">
      <h3 className="font-bold text-[20px] text-blue-400 2xl:text-[32px] mb-[20px]">
        Asignar Funcionario a Usuario
      </h3>

      {/* Mode toggle */}
      <div className="flex rounded-lg overflow-hidden border border-blue-400 mb-[24px]">
        <button
          type="button"
          onClick={() => isCopyMode && toggleMode()}
          className={`flex-1 h-[40px] text-sm font-medium transition-all ${
            !isCopyMode
              ? "bg-blue-400 text-white"
              : "bg-white text-blue-300 hover:bg-skyblue-800"
          }`}
        >
          Agregar Funcionarios
        </button>
        <button
          type="button"
          onClick={() => !isCopyMode && toggleMode()}
          className={`flex-1 h-[40px] text-sm font-medium transition-all border-l border-blue-400 ${
            isCopyMode
              ? "bg-blue-400 text-white"
              : "bg-white text-blue-300 hover:bg-skyblue-800"
          }`}
        >
          Copiar Funcionarios
        </button>
      </div>

      {/* Agregar mode */}
      {!isCopyMode && (
        <form onSubmit={handleSubmit(onSubmit)} className="text-blue-300">
          <div className="grid grid-cols-1 gap-y-[10px] lg:grid-cols-2">
            <div className="flex flex-col gap-y-[10px]">
              <h3 className="w-full h-[48px] flex justify-center items-center bg-skyblue-800">
                Empresa
              </h3>
              <div className="lg:mr-2">
                {isFetchingCompany ? (
                  <Skeleton variant="rectangular" height={48} />
                ) : (
                  <CustomSelectForms
                    control={control}
                    name="company"
                    options={dataCompany}
                    width="100%"
                  />
                )}
              </div>
            </div>
            <div className="flex flex-col gap-y-[10px]">
              <h3 className="w-full h-[48px] flex justify-center items-center bg-skyblue-800">
                Funcionarios
              </h3>
              <div className="lg:ml-2">
                <CustomMultipleSelect
                  control={control}
                  name="officer"
                  items={dataOfficer}
                  isLoading={isFetchingOfficer}
                  placeholder="Buscar oficial..."
                  isMultiSelect
                  hasSelectAll
                  height="min-h-[50px]"
                />
              </div>
            </div>
          </div>
          {selectedOfficersCount > 0 && (
            <div className="flex items-start gap-x-3 mt-4 px-4 py-3 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
              <span className="shrink-0 mt-0.5">
                <InfoCircleIcon />
              </span>
              <div className="text-sm">
                <p className="font-semibold text-blue-400">
                  Tienes{" "}
                  <span className="text-lg font-bold">{selectedOfficersCount}</span>{" "}
                  funcionario{selectedOfficersCount !== 1 ? "s" : ""} seleccionado{selectedOfficersCount !== 1 ? "s" : ""}
                </p>
                <p className="text-blue-300 mt-0.5">
                  Presiona{" "}
                  <span className="font-semibold text-blue-400">&ldquo;Agregar&rdquo;</span>{" "}
                  para incluirlos en la lista y luego guarda los cambios.
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 mt-4 lg:max-w-[50%] lg:mx-auto">
            <button
              type="submit"
              className="btn-white-blue h-[40px] lg:h-[58px] lg:!text-xl"
              disabled={isPendingRegisterOfficer}
            >
              Agregar
            </button>
          </div>
        </form>
      )}

      {/* Copy mode */}
      {isCopyMode && (
        <form onSubmit={handleSubmitCopy(onSubmitCopy)} className="text-blue-300">
          <div className="grid grid-cols-1 gap-y-[10px] lg:grid-cols-2">
            <div className="flex flex-col gap-y-[10px]">
              <h3 className="w-full h-[48px] flex justify-center items-center bg-skyblue-800">
                Empresa
              </h3>
              <div className="lg:mr-2">
                {isFetchingCompany ? (
                  <Skeleton variant="rectangular" height={48} />
                ) : (
                  <CustomSelectForms
                    control={controlCopy}
                    name="companyCopy"
                    options={dataCompany}
                    width="100%"
                  />
                )}
              </div>
            </div>
            <div className="flex flex-col gap-y-[10px]">
              <h3 className="w-full h-[48px] flex justify-center items-center bg-skyblue-800">
                Usuario a copiar
              </h3>
              <div className="lg:ml-2">
                <CustomSearchSelectForms
                  control={controlCopy}
                  name="userCopy"
                  options={dataUsers}
                  isLoading={isFetchingUsers}
                  placeholder="Buscar usuario..."
                  width="100%"
                />
              </div>
            </div>
          </div>

          {isFetchingOfficersToCopy && (
            <div className="flex items-center justify-center gap-x-2 mt-4 py-2 text-blue-300 text-sm">
              <svg
                className="animate-spin h-4 w-4 shrink-0"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
              <span>Obteniendo funcionarios para copiar...</span>
            </div>
          )}

          {!isFetchingOfficersToCopy && isOfficersCopyFetched && officersCopyCount > 0 && (
            <div className="flex items-start gap-x-3 mt-4 px-4 py-3 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
              <span className="shrink-0 mt-0.5">
                <InfoCircleIcon />
              </span>
              <div className="text-sm">
                <p className="font-semibold text-blue-400">
                  Se encontraron{" "}
                  <span className="text-lg font-bold">{officersCopyCount}</span>{" "}
                  funcionario{officersCopyCount !== 1 ? "s" : ""} para copiar
                </p>
                <p className="text-blue-300 mt-0.5">
                  Presiona{" "}
                  <span className="font-semibold text-blue-400">&ldquo;Agregar&rdquo;</span>{" "}
                  para incluirlos en la lista y luego guarda los cambios.
                </p>
              </div>
            </div>
          )}

          {!isFetchingOfficersToCopy && isOfficersCopyFetched && officersCopyCount === 0 && (
            <div className="flex items-center gap-x-3 mt-4 px-4 py-3 bg-amber-50 border-l-4 border-amber-400 rounded-r-lg text-sm text-amber-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              </svg>
              <span>
                El usuario seleccionado no tiene funcionarios asignados en esta empresa.
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 mt-4 lg:max-w-[50%] lg:mx-auto">
            <button
              type="submit"
              className="btn-white-blue h-[40px] lg:h-[58px] lg:!text-xl"
              disabled={isPendingRegisterOfficer || isFetchingOfficersToCopy}
            >
              Agregar
            </button>
          </div>
        </form>
      )}

      {/* Shared: officer list + save button */}
      {isFetchingOfficerById ? (
        <div className="mt-6">
          <div className="flex items-center gap-x-2 mb-5 text-blue-300 text-sm">
            <svg
              className="animate-spin h-4 w-4 shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
            <span>Trayendo funcionarios asignados del usuario...</span>
          </div>

          <Skeleton variant="text" width={240} height={44} sx={{ mb: "20px" }} />

          {/* Table header */}
          <div className="flex items-center bg-skyblue-800 px-4 py-3 gap-x-4">
            <div className="flex-1 flex justify-center">
              <Skeleton variant="text" width="55%" sx={{ bgcolor: "rgba(255,255,255,0.4)" }} />
            </div>
            <div className="flex-[2] flex justify-center">
              <Skeleton variant="text" width="60%" sx={{ bgcolor: "rgba(255,255,255,0.4)" }} />
            </div>
            <div className="flex-[2] flex justify-center">
              <Skeleton variant="text" width="45%" sx={{ bgcolor: "rgba(255,255,255,0.4)" }} />
            </div>
          </div>

          {/* Table rows */}
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center px-4 py-[18px] gap-x-4 border-b border-gray-100"
              style={{ backgroundColor: i % 2 !== 0 ? "#f9fafb" : "white" }}
            >
              <div className="flex-1 flex justify-center">
                <Skeleton variant="text" width="70%" />
              </div>
              <div className="flex-[2] flex justify-center">
                <Skeleton variant="text" width="80%" />
              </div>
              <div className="flex-[2] flex justify-between items-center">
                <Skeleton variant="text" width="50%" />
                <Skeleton
                  variant="rectangular"
                  width={36}
                  height={36}
                  sx={{ borderRadius: "6px", bgcolor: "#FFE1E1" }}
                />
              </div>
            </div>
          ))}

          {/* Pagination skeleton */}
          <div className="flex justify-between mt-[30px]">
            <Skeleton variant="rectangular" width={130} height={36} sx={{ borderRadius: "8px" }} />
            <Skeleton variant="rectangular" width={180} height={36} sx={{ borderRadius: "8px" }} />
          </div>
        </div>
      ) : (
        (listOfficer.length > 0 || dataOfficerById.length > 0) && (
          <>
            <ListOfficer
              localOfficer={listOfficer}
              deleteOfficer={deleteOfficer}
              dataOfficerById={dataOfficerById}
            />
            {listOfficer.length > 0 && (
              <div className="flex items-start gap-x-3 mt-5 px-4 py-3 bg-amber-50 border-l-4 border-amber-400 rounded-r-lg text-sm text-amber-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
                  />
                </svg>
                <span>
                  Tienes{" "}
                  <strong>
                    {listOfficer.length} funcionario{listOfficer.length !== 1 ? "s" : ""}
                  </strong>{" "}
                  pendiente{listOfficer.length !== 1 ? "s" : ""} de guardar. No olvides presionar{" "}
                  <strong>&ldquo;Guardar&rdquo;</strong> para confirmar los cambios.
                </span>
              </div>
            )}
            <div className="grid grid-cols-1 mt-4 lg:max-w-[50%] lg:mx-auto">
              <button
                className="btn-blue h-[40px] lg:h-[58px] lg:!text-xl"
                disabled={
                  listOfficer.length === 0 || isPendingRegisterOfficer
                }
                type="button"
                onClick={() => onRegisterOfficer()}
              >
                Guardar
              </button>
            </div>
          </>
        )
      )}
    </CustomModal>
  );
};
