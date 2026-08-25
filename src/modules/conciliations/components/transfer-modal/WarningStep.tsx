import { ForbiddenIcon } from '@global/icons';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { IAccountPatrimonyData } from 'modules/conciliations/interfaces/response/patrimony.interface';

interface ActionButtonsProps {
	onTranfer: () => void;
	accounts?: IAccountPatrimonyData[];
	isPending?: boolean;
}

export const WarningStep = ({
	onTranfer,
	isPending,
	accounts,
}: ActionButtonsProps) => {

	return (
		<div className='flex flex-col items-center pt-4 gap-7 text-blue-400'>
			<header className='flex flex-col items-center gap-4'>
				<ForbiddenIcon
					sx={{
						width: '70px',
						height: '70px',
					}}
					fill='#FF0000'
				/>
				<h3 className='text-2xl font-medium'>Importante!!</h3>
			</header>

			<div className='flex flex-col items-center justify-center gap-1 text-lg'>
				<p>Estás a punto de transferir masivamente las cuentas:</p>
				<ul className='flex items-center flex-col'>
					{accounts?.map((account) => (
						<li
							key={account.accountCode}
							className='uppercase'>
							{account.ccta20} - {account.nlar20} {account.currency}
						</li>
					))}
				</ul>
			</div>

			<CustomButton
				variant='edit'
				className='w-full font-medium'
				onClick={onTranfer}
				disabled={isPending}>
				Comprendido
			</CustomButton>
		</div>
	);
};
