import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { useForm } from 'react-hook-form';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';

type ModalFormValues = {
  ownerCode: string;
  percentage: number;
};

type ModalAddOwnerProps = {
  open: boolean;
  onClose: () => void;
  availablePercentage: number;
  onAdd: (newOwner: { ownerCode: string; percentage: number }) => void;
  ownersSearchList: { label: string; value: string }[];
  isFetchingSearchOwners: boolean;
  setSearchOwner: (value: string) => void;
};

export const ModalAddOwner = ({
  open,
  onClose,
  availablePercentage,
  onAdd,
  ownersSearchList,
  isFetchingSearchOwners,
  setSearchOwner
}: ModalAddOwnerProps) => {
  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { isValid }
  } = useForm<ModalFormValues>({
    mode: 'onChange'
  });

  const percentage = Number(watch('percentage') ?? 0);

  const isValidForm = isValid;
  const isWithinLimit = percentage > 0 && percentage <= availablePercentage;

  const handleFormSubmit = (data: ModalFormValues) => {
    onAdd(data);
    reset();
    onClose();
  };

  return (
    <CustomModal open={open} onClose={onClose} width="600px">
      <div className="flex flex-col gap-4 overflow-y-auto px-12 pt-12 pb-12 pr-12 max-h-[calc(100vh-64px)]">
				<h3 className="font-medium text-xl text-blue-400 lg:text-3xl">Agregar Propietario</h3>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <CustomSearchInput
            name='ownerCode'
            control={control}
            width='100%'
            options={ownersSearchList}
            onSearch={setSearchOwner}
            loading={isFetchingSearchOwners}
            placeholder='Seleccione'
          />

          <CustomInput
            name='percentage'
            label='% de Propiedad'
            control={control}
            width='100%'
            placeholder='Ejm: 50'
            type='number'
          />

          <div className="text-sm text-gray-500">
            Propiedad disponible luego de asignar: {availablePercentage - percentage}%
          </div>

          <div className='grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2'>
            <CustomButton
              variant='outline'
              onClick={onClose}>
              Cancelar
            </CustomButton>
            <CustomButton
              type="submit"
              disabled={!isValidForm || !isWithinLimit}
            >
              Agregar
            </CustomButton>
          </div>
        </form>
      </div>
    </CustomModal>
  );
};
