import { IModalPropsComponent } from '@global/interface/modals.interface';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface Props extends IModalPropsComponent {
  observation: string;
  orderNumber: string;
}

/**
 * Observacion completa de una orden. La celda de la grilla la muestra recortada para no
 * estirar la fila; aca se lee entera, con los saltos de linea tal como los guardo el core.
 */
export const ModalObservation = ({ open, onClose, observation, orderNumber }: Props) => {
  return (
    <CustomModal width="560px" open={open} onClose={onClose}>
      <div className='px-6 pt-8 pb-6 flex flex-col gap-1 text-left'>
        <h3 className='text-xl font-bold text-[#14205B]'>Observación</h3>
        <span className='text-xs text-gray-500'>Orden {orderNumber}</span>
        <p className='mt-3 text-sm text-[#14205B] whitespace-pre-wrap break-words max-h-[50vh] overflow-y-auto'>
          {observation}
        </p>
      </div>
    </CustomModal>
  );
};
