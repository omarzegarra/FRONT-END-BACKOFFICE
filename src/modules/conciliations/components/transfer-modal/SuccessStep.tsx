import { CheckBlueIcon, CheckVerifiyIcon } from '@global/icons';
import { ErrorCloseIcon } from '@global/icons/ErrorCloseIcon';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { TranferAccountDataFormat } from 'modules/conciliations/interfaces/response/tranfer.interface';
import { findNumberStatements } from 'modules/conciliations/utils/findNumberStatements';
interface ISuccessStepProps {
	onClose?: () => void;
	data?: TranferAccountDataFormat | TranferAccountDataFormat[];
}

export const SuccessStep = ({ data, onClose }: ISuccessStepProps) => {
	const iconStatus = (status: boolean) => {
		return status ? <CheckVerifiyIcon /> : <ErrorCloseIcon fill='#FF0000' />;
	};

	const lengthNumberStatements = findNumberStatements(data);

	return (
		<div className='pt-4 flex flex-col items-center gap-4 text-blue-400'>
			<CheckBlueIcon className='text-blue-200 text-[60px]' />
			<p className='font-medium text-2xl text-center'>
				Estado de la tranferencia
			</p>

			{Array.isArray(data) && (
				<>
					<div className='w-full px-4 mt-2 space-y-4'>
						<h2 className='text-xl font-medium'>Información general</h2>

						<div className='flex items-start flex-col gap-2'>
							<div className='inline-flex items-center gap-2'>
								<ErrorCloseIcon fill='#FF0000' />
								<p>Transferencias fallidas: {lengthNumberStatements.errors}</p>
							</div>
							<div className='inline-flex items-center gap-2'>
								<CheckVerifiyIcon />
								<p>Transferencias exitosas: {lengthNumberStatements.success}</p>
							</div>
						</div>
					</div>
					<hr className='border w-[95%] px-4 border-gray-100' />
				</>
			)}

			<ul className='flex flex-col gap-2 w-full px-4 text-lg'>
				{Array.isArray(data) &&
					data.map((item, index) => (
						<li
							key={index}
							className='flex items-center gap-2'>
							{iconStatus(item.status)}
							<p>{item.message}</p>
						</li>
					))}

				{!Array.isArray(data) && data && (
					<li className='flex items-center gap-2'>
						{iconStatus(data.status)}
						<p>{data.message}</p>
					</li>
				)}
			</ul>

			<CustomButton
				variant='edit'
				className='w-full font-medium'
				onClick={onClose}>
				Continuar
			</CustomButton>
		</div>
	);
};
