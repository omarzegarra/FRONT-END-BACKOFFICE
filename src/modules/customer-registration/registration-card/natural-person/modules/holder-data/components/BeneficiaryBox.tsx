import {
	Control,
	FieldErrors,
	useFieldArray,
	UseFormWatch,
} from 'react-hook-form';
import { FormAdditionalDataSchema } from '../schema/form-aditonal-data.schema';
import { useModal } from '@global/hooks/useModal';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { LastMessage } from '@ui/Atoms/LastMessage/LastMessage';
import { AccordionAditional } from './AccordionAditional';
import { ISelectOptionGlobal } from '@global/interface/select.interface';

interface BeneficiaryBoxProps {
	control: Control<FormAdditionalDataSchema>;
	errors: FieldErrors<FormAdditionalDataSchema>;
	watch: UseFormWatch<FormAdditionalDataSchema>;
	documentTypeData?: ISelectOptionGlobal[];
	loadingReniec?: Record<number, boolean>;
	getDataReniec?: (docType: string, docNumber: string, index: number) => void;
	skipReniec?: boolean;
}

export const BeneficiaryBox = ({
	control,
	errors,
	watch,
	documentTypeData,
	loadingReniec,
	getDataReniec,
	skipReniec
}: BeneficiaryBoxProps) => {
	const { fields, append, remove } = useFieldArray({
		control,
		name: 'arrayBeneficiary',
	});

	const modalWarring = useModal();

	const addNewBeneficiary = () => {
		if (fields.length === 9) {
			modalWarring.openModal();
			return;
		}
		append({
			docNumber: '',
			docType: '',
			firstName: '',
			maternalSurname: '',
			paternalSurname: '',
		});
	};

	return (
		<>
			{modalWarring.open && (
				<CustomModal
					onClose={modalWarring.closeModal}
					open={modalWarring.open}>
					<LastMessage
						closeModal={modalWarring.closeModal}
						message='El limite de beneficiarios es de 9. Considerar eliminar algunos de los anteriores o modificarlos para continuar.'
						typeIcon='warning'
					/>
				</CustomModal>
			)}
			<div className='flex flex-col gap-y-3 mt-5 lg:flex-row-reverse lg:items-center lg:justify-between lg:w-[55%] lg:mt-16'>
				<h3 className='text-blue-400 font-medium text-lg lg:text-center'>
					Beneficiarios
				</h3>
				<button
					className='text-blue-400 p-4 py-3 rounded-[10px] border border-[#236BDE] w-[90%] mx-auto lg:w-fit lg:mx-0'
					type='button'
					onClick={addNewBeneficiary}>
					Agregar Más +
				</button>
			</div>
			{fields.map((beneficiary, index) => {
				return (
					<AccordionAditional
						key={beneficiary.id}
						index={index}
						control={control}
						remove={remove}
						watch={watch}
						errors={errors}
						documentTypeData={documentTypeData}
						getDataReniec={getDataReniec}
						loadingReniec={loadingReniec}
					/>
				);
			})}
		</>
	);
};
