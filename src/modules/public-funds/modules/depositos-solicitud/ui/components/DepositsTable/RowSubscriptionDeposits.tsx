import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell'
import { currencyFormat } from '@global/utils/currencyFormat';
import { Tooltip } from '@mui/material';
import { EyeIcon, TrashIcon } from '@global/icons';
import { useModal } from '@global/hooks/useModal';
import { IPublicFundSubscriptionDeposit } from 'modules/public-funds/interfaces/public-funds.interface';
import { ModalDeleteDeposit } from '../ModalDeleteDeposit/ModalDeleteDeposit';
import { ModalShowDepositDoc } from 'modules/public-funds/components/ModalShowDepositDoc';


interface RowSubscriptionDepositsProps {
  deposit: IPublicFundSubscriptionDeposit;
}

export const RowSubscriptionDeposits = ({ deposit }: RowSubscriptionDepositsProps) => {
  const modalShowDepositDoc = useModal();
  const modalDeleteDeposit = useModal();
  return (
    <>
      {
        modalShowDepositDoc.open && (
          <ModalShowDepositDoc deposit={deposit} modalShowDepositDoc={modalShowDepositDoc} />
        )
      }
        {
          modalDeleteDeposit.open && (
            <ModalDeleteDeposit
              deposit={deposit}
              isOpen={modalDeleteDeposit.open}
              onClose={modalDeleteDeposit.closeModal}
            />
          )
        }
      <CustomTableCell
        align='center'
        sx={{ px: "8px" }}
      >
        {deposit.nroOperacion}
      </CustomTableCell>
      <CustomTableCell
        align='center'
        sx={{ px: "8px" }}
      >
        {deposit.cuentaBanco}
      </CustomTableCell>

      <CustomTableCell
        align='center'
        sx={{ px: "8px" }}
      >
        {deposit.nombreBanco}
      </CustomTableCell>
      <CustomTableCell
        align='center'
        sx={{ px: "8px" }}
      >
        {deposit.tipoOperacion}
      </CustomTableCell>
      <CustomTableCell
        align='center'
        sx={{ px: "8px" }}
      >
        {currencyFormat(Number(deposit.importeDeposito))}
      </CustomTableCell>
      <CustomTableCell
        align='center'
        sx={{ px: "8px" }}
      >
        {deposit.descMoneda}
      </CustomTableCell>
      <CustomTableCell
        align='center'
        sx={{ px: "8px" }}
      >
        <div className='w-full flex flex-row gap-x-4 justify-center'>
          <button type="button" onClick={modalShowDepositDoc.openModal}
            className="cursor-pointer text-blue-200">
            <Tooltip title="Ver archivo" placement="top" arrow>
              <span>
                <EyeIcon />
              </span>
            </Tooltip>
          </button>
        </div>

      </CustomTableCell>
      <CustomTableCell
        align='center'
        sx={{ px: "8px" }}
      >
        <div className='w-full flex flex-row gap-x-4 justify-center'>
          <button type="button" onClick={modalDeleteDeposit.openModal}
            className="cursor-pointer text-red-700">
            <Tooltip title="Eliminar deposito" placement="top" arrow>
              <span>
                <TrashIcon />
              </span>
            </Tooltip>
          </button>
        </div>

      </CustomTableCell>
    </>
  )
}
