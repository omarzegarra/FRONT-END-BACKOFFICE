import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell'
import { currencyFormat2 } from '@global/utils/currencyFormat';
import { Tooltip } from '@mui/material';
import { EyeIcon } from '@global/icons';
import { DownloadIcon } from '@global/icons/DownloadIcon';
import { useDownloadDeposit } from './useDownloadDeposit';
import { ModalShowDepositDoc } from '../../../../../components/ModalShowDepositDoc';
import { useModal } from '@global/hooks/useModal';
import { IPublicFundSubscriptionDeposit } from 'modules/public-funds/interfaces/public-funds.interface';


interface RowSubscriptionDepositsProps {
  deposit: IPublicFundSubscriptionDeposit;
}

export const RowSubscriptionDeposits = ({ deposit }: RowSubscriptionDepositsProps) => {
  const { downloadDepositAction } = useDownloadDeposit();
  const modalShowDepositDoc = useModal();

  return (
    <>
      {
        modalShowDepositDoc.open && (
          <ModalShowDepositDoc deposit={deposit} modalShowDepositDoc={modalShowDepositDoc} />
        )
      }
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
        {currencyFormat2(deposit.importeDeposito, 2, 4)}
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
          <button type="button"
            onClick={() => downloadDepositAction({
              codDeposito: deposit.codigoDeposito,
              fileExt: deposit.fileExt,
              codRegistro: deposit.codRegistro
            })}>
            <Tooltip title="Descargar archivo de deposito" placement="top" arrow>
              <span>
                <DownloadIcon fill={"#1164e7"} size={26} />
              </span>
            </Tooltip>
          </button>
        </div>

      </CustomTableCell>
    </>
  )
}
