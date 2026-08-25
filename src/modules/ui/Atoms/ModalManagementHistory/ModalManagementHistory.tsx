import { ReceiptEditIcon } from '@global/icons';
import {
	CircularProgress,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
} from '@mui/material';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import {
	IValuesCustodyLetter,
	SelectedCodes,
} from 'modules/values/interfaces/response/custody-letter.interface';

interface Props {
	open: boolean;
	onClose: () => void;
	codes: SelectedCodes;
	currentValue: IValuesCustodyLetter;
}

export const ModalManagementHistory = ({
	onClose,
	open,
	codes,
	currentValue,
}: Props) => {
	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<div className='flex items-center justify-center text-blue-600 gap-x-8 pt-10'>
				<ReceiptEditIcon className='text-[25px]' />
				<h3 className='font-medium text-xl'>Histórico gestión</h3>
			</div>
			<TableContainer className='mt-5'>
				<Table>
					<TableHead className='bg-skyblue-250'>
						<TableRow>
							<TableCell
								className='text-xs lg:text-sm'
								sx={{ fontWeight: '500' }}
								align='center'>
								Fecha
							</TableCell>
							<TableCell
								className='text-xs lg:text-sm'
								sx={{ fontWeight: '500' }}
								align='center'>
								Hora
							</TableCell>
							<TableCell
								className='text-xs lg:text-sm'
								sx={{ fontWeight: '500' }}
								align='center'>
								Usuario
							</TableCell>
							<TableCell
								className='text-xs lg:text-sm'
								sx={{ fontWeight: '500' }}
								align='center'>
								Status
							</TableCell>
							<TableCell
								className='text-xs lg:text-sm'
								sx={{ fontWeight: '500' }}
								align='center'>
								Departamentos
							</TableCell>
						</TableRow>
					</TableHead>
					<TableBody className='bg-gray-150'>
						<TableRow>
							<TableCell
								align='center'
								className='border-none px-2 text-xs lg:text-sm lg:px-4'>
								12/11/2024
							</TableCell>
							<TableCell
								align='center'
								className='border-none px-2 text-xs lg:text-sm lg:px-4'>
								09:27:59
							</TableCell>
							<TableCell
								align='center'
								className='border-none px-2 text-xs lg:text-sm lg:px-4'>
								Hernán Méndez
							</TableCell>
							<TableCell
								align='center'
								className='border-none px-2 text-xs lg:text-sm lg:px-4'>
								Visto
							</TableCell>
							<TableCell
								align='center'
								className='border-none px-2 text-xs lg:text-sm lg:px-4'>
								<span className='underline decoration-solid'>Asesores</span>
							</TableCell>
						</TableRow>
						<TableRow>
							<TableCell
								align='center'
								className='border-none px-2 text-xs lg:text-sm lg:px-4'>
								12/11/2024
							</TableCell>
							<TableCell
								align='center'
								className='border-none px-2 text-xs lg:text-sm lg:px-4'>
								09:27:59
							</TableCell>
							<TableCell
								align='center'
								className='border-none px-2 text-xs lg:text-sm lg:px-4'>
								Hernán Méndez
							</TableCell>
							<TableCell
								align='center'
								className='border-none px-2 text-xs lg:text-sm lg:px-4'>
								Visto
							</TableCell>
							<TableCell
								align='center'
								className='border-none px-2 text-xs lg:text-sm lg:px-4'>
								<span className='underline decoration-solid'>Asesores</span>
							</TableCell>
						</TableRow>
					</TableBody>
				</Table>
			</TableContainer>
		</CustomModal>
	);
};
