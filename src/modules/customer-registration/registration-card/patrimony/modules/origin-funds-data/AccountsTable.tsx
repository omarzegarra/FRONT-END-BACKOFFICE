import {
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
} from '@mui/material';
import { EyeIcon, TrashIcon } from '@global/icons';
import { Account } from './schema/origin-funds.schema';
import { ACCOUNT_COLUMNS } from './const/columns.const';

interface OriginFundsProps {
	onDelete: (index: number) => void;
	data: Account[];
}

export const AccountsTable = ({ data, onDelete }: OriginFundsProps) => {
	return (
		<TableContainer
			sx={{
				paddingBottom: '20px',
				overflowX: 'auto',
				'&::-webkit-scrollbar': {
					height: '18px',
				},
				'&::-webkit-scrollbar-track': {
					background: '#74C947',
					borderRadius: '10px',
					height: '18px',
				},
				'&::-webkit-scrollbar-thumb': {
					background: '#FFFFFF',
					borderRadius: '10px',
					border: '2px solid transparent',
					backgroundClip: 'content-box',
				},
			}}>
			<Table
				sx={{
					minWidth: 'max-content',
				}}
				size='small'>
				<TableHead
					sx={{
						backgroundColor: 'skyblue.600',
					}}>
					<TableRow className='bg-skyblue-150'>
						{ACCOUNT_COLUMNS.map((column) => (
							<TableCell
								align='center'
								width={column.width}
								key={column.field}>
								{column.headerName}
							</TableCell>
						))}
					</TableRow>
				</TableHead>
				<TableBody>
					{data.map((row, i) => (
						<TableRow key={i}>
							<TableCell align='center'>{row.entityFinancier}</TableCell>
							<TableCell align='center'>{row.currency}</TableCell>
							<TableCell align='center'>{row.typeAccount}</TableCell>
							<TableCell align='center'>{row.numberAccount}</TableCell>
							<TableCell align='center'>{row.cci}</TableCell>
							<TableCell align='center'>
								<div className='flex items-center gap-2'>
									<button className='bg-blue-400 bg-opacity-25 text-white text-xs font-normal py-3 px-3 flex items-center justify-center rounded-[10px] gap-x-1 hover:bg-opacity-100 transition-all duration-300'>
										<EyeIcon
											sx={{
												fontSize: '14px',
											}}
										/>
										Ver
									</button>
									<button
										className='bg-[#FDE6E6] flex items-center justify-center rounded-[10px] w-[40px] h-[40px]'
										type='button'
										onClick={() => onDelete(i)}>
										<TrashIcon className='text-red-100' />
									</button>
								</div>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</TableContainer>
	);
};
