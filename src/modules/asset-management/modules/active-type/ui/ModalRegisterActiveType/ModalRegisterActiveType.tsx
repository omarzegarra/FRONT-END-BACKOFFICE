import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalRegisterActiveType } from "./useModalRegisterActiveType";
import { ITypePatrimonies } from "../../interface/type-patrimonies.interface";

interface Props {
  onClose: () => void;
  open: boolean;
  data: ITypePatrimonies | null;
}

export const ModalRegisterActiveType = ({ onClose, open, data }: Props) => {
  const {
    control,
    handleSubmit,
    isValid,
    isFetchingProductList,
    productList,
    isFetchinDataById,
    isEdited
  } = useModalRegisterActiveType(onClose, data);

  return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<form
				className="flex flex-col gap-4 overflow-y-auto px-12 pt-12 pb-12 pr-12 max-h-[calc(100vh-64px)]"
				onSubmit={handleSubmit}>
				<h3 className='font-medium text-2xl lg:text-3xl'>
					{data ? 'Editar registro' : 'Registro nuevo'}
				</h3>

				<div className='grid grid-cols-1 gap-y-2 mt-[25px] lg:gap-x-6 lg:grid-cols-2'>
					{isFetchinDataById ? (
						Array.from({ length: 4 }).map((_, index) => (
							<div
								className='animate-pulse bg-gray-100 h-14'
								key={index}
							/>
						))
					) : (
						<>
							<CustomSelectForms
								name='assetCode'
								options={productList}
								width='100%'
								variant='secondary'
								label='Código del bien'
								control={control}
								disabled={isEdited}
								isLoading={isFetchingProductList}
							/>

							<CustomInput
								control={control}
								name='assetName'
								label='Nombre del bien'
								variant='secondary'
								hasValidation
								width='100%'
								disabled
								placeholder='Digite el nombre del bien'
								isUpperCase
							/>

							<CustomInput
								control={control}
								name='description'
								label='Descripción'
								variant='secondary'
								hasValidation
								width='100%'
								placeholder='Digite la descripción'
								isUpperCase
								disabled={isEdited}
							/>

							<CustomInput
								control={control}
								name='depreciationPercentage'
								label='% de depreciación'
								variant='secondary'
								hasValidation
								placeholder='Digite el % de depreciación'
								width='100%'
								type='number'
							/>
						</>
					)}
				</div>

				<div className='grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2'>
					<CustomButton
						variant='outline'
						onClick={onClose}>
						Cancelar
					</CustomButton>
					<CustomButton
						type='submit'
						disabled={!isValid}>
						{data ? 'Actualizar' : 'Registrar'}
					</CustomButton>
				</div>
			</form>
		</CustomModal>
	);
};
