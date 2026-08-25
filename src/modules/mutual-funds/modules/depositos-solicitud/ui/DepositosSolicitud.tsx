"use client"

import { Skeleton } from "@mui/material";
import { DepositsTable } from "./components/DepositsTable/DepositsTable";
import { DepositsHeader } from "./components/DepositsHeader/DepositsHeader";
import { useGetDeposits } from "../hooks/useGetDeposits";
import { useParams } from "next/navigation";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { AddSquareIcon } from "@global/icons";
import { BackButton } from "./components/BackButton/BackButton";
import { useModal } from "@global/hooks/useModal";
import { ModalAddDeposit } from "./components/ModalAddDeposit/ModalAddDeposit";
import { DepositsCalc } from "./components/DepositsCalc/DepositsCalc";
import { useTableInvestmentInfo } from "modules/mutual-funds/hooks/useTableInvestmentInfo";

export const DepositosSolicitud = () => {
  const { id: codRegistro } = useParams<{ id: string }>();
  const { subDetails, deposits, isFetchingInfo, calculoImporte } = useGetDeposits();
  const {
    parentRef,
    virtualizer,
  } = useTableInvestmentInfo({ dataTable: deposits });

  const addDepositModal = useModal();

  return (
    <>
      {
        addDepositModal.open && (
          <ModalAddDeposit
            isOpen={addDepositModal.open}
            onClose={addDepositModal.closeModal}
          />
        )
      }
      <div className='flex flex-col items-center gap-4 text-blue-400 mt-8 px-4'>
        <h1 className='font-medium text-xl text-left w-full'>
          Información de registro de la inversión nro : {codRegistro}
        </h1>
        <div className="w-full mt-6">
          {
            (isFetchingInfo) ? <Skeleton
              variant='rectangular'
              height={500}
              width={"full"}
            /> : (
              <div className="flex flex-col gap-y-8 w-full">
                <DepositsHeader subDetails={subDetails}/>
                <div className='items-center flex justify-start w-full gap-x-4 gap-y-4'>
                  <BackButton />
                  <CustomButton
                    variant='success'
                    sizes='sm'
                    type='button'
                    className='h-full gap-x-2.5'
                    onClick={() => addDepositModal.openModal()}>
                    <AddSquareIcon className='text-base' />
                    Agregar depósito
                  </CustomButton>
                </div>
                <DepositsTable deposits={deposits} parentRef={parentRef} virtualizer={virtualizer} />
                <DepositsCalc calculoImporte={calculoImporte} />
              </div>
            )
          }
        </div>
      </div>
    </>
  )
}
