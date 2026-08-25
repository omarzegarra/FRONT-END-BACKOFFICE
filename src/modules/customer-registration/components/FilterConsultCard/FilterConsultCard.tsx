import { useFilterConsultCard } from "./useFilterConsultCard";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { Box, Skeleton, Typography } from "@mui/material";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { SearchIcon } from "@global/icons";
import { ConfirmationModal } from "@ui/Atoms/ConfirmationModal/ConfirmationModal";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { ModalSearchAccountsByDoc } from "../ModalAccountsByDoc/ModalAccountsByDoc";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";


export const FilterConsultCard = ({
  module,
}: {
  module?:
    | "customer-registration"
    | "card-management"
    | "consult-card"
    | "operations-management"
    | "complince-management";
}) => {
  const {
    control,
    handleSubmit,
    onSubmit,
    isFetchingCompanies,
    dataCompanies,
    dataCustomerStatus,
    isFetchingCustomerStatus,
    watchCompany,
    onResetValues,
    listCustomers,
    modalApprove,
    handleApproveModal,
    modalSignatureRepresentative,
    modalSearchAssociatedAccountsByDoc,
    handleSendSignatureRepresentatives
  } = useFilterConsultCard();

  return (
    <>
      {
        modalApprove.open && (
          <CustomModal
            open={modalApprove.open}
            onClose={modalApprove.closeModal}
          >
            <ConfirmationModal
              handleNextStep={handleApproveModal}
              handlePrevStep={modalApprove.closeModal}
              message="¿Estimado(a), está seguro que desea aprobar este cliente?"
            />
          </CustomModal>
        )
      }
      {
        modalSearchAssociatedAccountsByDoc.open && (
          <ModalSearchAccountsByDoc />
        )
      }
      {
        modalSignatureRepresentative.open && (
          <CustomModal
            open={modalSignatureRepresentative.open}
            onClose={modalSignatureRepresentative.closeModal}
          >
            <ConfirmationModal
              handleNextStep={handleSendSignatureRepresentatives}
              handlePrevStep={modalSignatureRepresentative.closeModal}
              message="¿Estimado(a), está seguro que desea enviar a firmar a los representantes?"
            />
          </CustomModal>
        )
      }
      <div className="bg-white rounded-[10px] w-full">
        <form
          className="px-[15px] py-4 lg:px-[26px]"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4">
            {!isFetchingCompanies ? (
              <CustomSelectForms
                name="company"
                label="Empresa"
                control={control}
                options={dataCompanies}
                width="100%"
              />
            ) : (
              <Skeleton variant="rectangular" className="!h-[50px] w-full" />
            )}
            {!isFetchingCustomerStatus ? (
              <CustomSelectForms
                name="status"
                label="Estados"
                control={control}
                options={dataCustomerStatus}
                width="100%"
              />
            ) : (
              <Skeleton variant="rectangular" className="!h-[50px] w-full" />
            )}
            {module === "complince-management" && (
              <CustomDatePicker
                name="dateFrom"
                label="Fecha de Registro"
                control={control}
                width="100%"
              />
            )}
            <CustomInput
              name="customerCode"
              label="Código del Cliente"
              control={control}
              width="100%"
              placeholder="Digite el cliente"
              type="number"
            />
            <CustomInput
              name="lastNames"
              label="Apellidos y Nombres"
              control={control}
              width="100%"
              placeholder="Digite los apellidos y nombres"
            />
            <CustomInput
              name="documentNumber"
              label="Número de Documento"
              control={control}
              width="100%"
              placeholder="Digite el número"
            />
            <CustomButton
              className="h-full"
              variant="primary"
              type="submit"
              sizes="sm"
              disabled={!watchCompany}
            >
              <SearchIcon
                sx={{
                  fontSize: "17px",
                  color: "white",
                }}
              />
              Buscar
            </CustomButton>
            <CustomButton
              type="button"
              variant="outline"
              sizes="sm"
              onClick={onResetValues}
              // disabled={disabledButtons}
              className="!h-full"
            >
              Limpiar
            </CustomButton>
            {/* {module === "complince-management" && (
              <CustomButton
                type="button"
                variant="green"
                sizes="sm"
                onClick={modalApprove.openModal}
                disabled={listCustomers.length === 0}
                className="!h-full"
              >
                Aprobar
              </CustomButton>
            )} */}
            {module === "card-management" && (
              <CustomButton
                type="button"
                variant="green"
                sizes="sm"
                onClick={modalSignatureRepresentative.openModal}
                disabled={listCustomers.length === 0}
                className="!h-full"
              >
                Enviar firma a representantes
              </CustomButton>
            )}
            {(module === "card-management" || module === "complince-management") && (
              <CustomButton
                className="!h-full"
                variant="green"
                type="button"
                sizes="sm"
                onClick={modalSearchAssociatedAccountsByDoc.openModal}
              >
                <SearchIcon
                  sx={{
                    fontSize: "17px",
                    color: "white",
                  }}
                />
                Consultar cuentas asociadas por documento
              </CustomButton>
            )}
          </div>
        </form>
      </div>
    </>
  );
};
