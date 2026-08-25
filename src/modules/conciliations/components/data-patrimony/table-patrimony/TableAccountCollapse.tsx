import { useRowSelect } from '@global/providers/RowSelectProvider';
import {
	Collapse,
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableRow,
} from '@mui/material';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { PATRIMONY_TABLE_COLUMNS } from 'modules/conciliations/const/colums.const';
import {
	IAccountPatrimonyData,
	IPatrimonWithAccount,
} from 'modules/conciliations/interfaces/response/patrimony.interface';

interface CollapseTableProps {
	open: boolean;
	accounts: IAccountPatrimonyData[];
}

export const TableAccountCollapse = ({
	accounts,
	open,
}: CollapseTableProps) => {
	const { selectRow, handleSelectRow } = useRowSelect<IAccountPatrimonyData>();

	return (
		<TableRow>
			<TableCell
				style={{ padding: 0 }}
				colSpan={10}>
				<Collapse
					in={open}
					timeout='auto'
					unmountOnExit>
					<Table size='small'>
						<TableHead>
							<TableRow>
								<TableCell
									align='center'
									sx={{
										width: '90px',
										padding: 0,
										border: 'none',
									}}></TableCell>
								{PATRIMONY_TABLE_COLUMNS.map(({ key, label }) => (
									<TableCell
										key={key}
										align='center'
										sx={{
											width: '120px',
											padding: 0,
											border: 'none',
										}}></TableCell>
								))}
							</TableRow>
						</TableHead>
						<TableBody>
							{accounts.map((data, index) => (
								<TableRow
									key={data.accountCode + index}
									className={`${
										selectRow.includes(data) ? 'bg-skyblue-150' : ''
									}`}>
									<TableCell
										sx={{ height: '40px', py: '16px' }}
										align='center'>
										<CustomCheckbox
											checked={selectRow.includes(data)}
											onChange={() => handleSelectRow(data)}
										/>
									</TableCell>
									<TableCell
										align='center'
										sx={{ height: '40px', py: '16px' }}>
										{data.code} - {data.library}
									</TableCell>
									<TableCell
										align='center'
										sx={{ height: '40px', py: '16px' }}>
										{data.company}
									</TableCell>
									<TableCell
										align='center'
										sx={{ height: '40px', py: '16px' }}>
										{data.startDate}
									</TableCell>
									<TableCell
										align='center'
										sx={{ height: '40px', py: '16px' }}>
										{data.endDate}
									</TableCell>
									<TableCell
										sx={{ height: '40px', py: '16px' }}
										align='center'>
										{data.nlar20}
									</TableCell>
									<TableCell
										sx={{ height: '40px', py: '16px' }}
										align='center'>
										{data.currency}
									</TableCell>
									<TableCell
										sx={{ height: '40px', py: '16px' }}
										align='center'>
										{data.ccta20}
									</TableCell>
									<TableCell
										sx={{ height: '40px', py: '16px' }}
										align='center'>
										{data.configuration}
									</TableCell>
									<TableCell
										sx={{ height: '40px', py: '16px' }}
										align='center'>
										{data.lastLoad}
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</Collapse>
			</TableCell>
		</TableRow>
	);
};
