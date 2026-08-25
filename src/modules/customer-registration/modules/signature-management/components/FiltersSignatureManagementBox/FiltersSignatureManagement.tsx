"use client";

import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { useFilterSignatureManagementBox } from "./useFilterSignatureManagementBox";
import { AddSquareIcon, SearchIcon } from "@global/icons";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { ModalRegisterSignature } from "../ModalRegisterSignature/ModalRegisterSignature";
import { SwitchButton } from "@ui/Atoms/SwitchButton";

export const FiltersSignatureManagement = () => {
  const {
    control,
    handleSubmit,
    onSubmit,
    dataCompanyPermission,
    handleReset,
    isValid,
    openModal,
    toggleModal,
    modeAuto,
    handleEnabledStatus,
    bodyRequest,
  } = useFilterSignatureManagementBox();

  return (
    <>
      {openModal && (
        <ModalRegisterSignature
          open={openModal}
          onClose={toggleModal}
          dataCompanyPermission={dataCompanyPermission}
        />
      )}

      <div className="bg-white rounded-[10px] w-full">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="px-[15px] py-4 lg:px-[26px]"
        >
          <div className="flex items-center justify-between flex-col md:flex-row gap-4">
            <div className="md:max-w-sm w-full">
              <CustomSelectForms
                width="100%"
                name="company"
                label="Empresa:"
                control={control}
                options={dataCompanyPermission}
              />
            </div>

            <div className="flex items-center gap-4 flex-col md:flex-row w-full justify-end">
              {bodyRequest.company && (
                <SwitchButton
                  initialStatus={modeAuto}
                  handleChangeStatus={handleEnabledStatus}
                  isDisabled={!bodyRequest.company}
                />
              )}
              <CustomButton
                sizes="sm"
                type="submit"
                variant="primary"
                disabled={!isValid}
                className="w-full md:w-fit"
              >
                <SearchIcon sx={{ fontSize: "17px", color: "white" }} />
                Buscar
              </CustomButton>

              <button
                className="w-full md:w-fit bg-[#74C947] text-white rounded-[10px] px-6 py-2 flex items-center justify-center gap-x-[10px] font-medium text-sm disabled:bg-[#BEC8D0] h-[40px] min-w-[130px] text-[14px] line-clamp-[20px]"
                onClick={toggleModal}
              >
                <AddSquareIcon sx={{ fontSize: "18px" }} />
                Crear firma
              </button>

              <CustomButton
                sizes="sm"
                type="button"
                variant="outline"
                onClick={handleReset}
                className="w-full md:w-fit"
              >
                Limpiar
              </CustomButton>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};
