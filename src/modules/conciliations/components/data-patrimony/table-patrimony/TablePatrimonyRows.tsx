import { TableBody, TableCell, TableRow } from '@mui/material';
import { TableAccountCollapse } from './TableAccountCollapse';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { ArrowDownIcon } from '@global/icons';
import { IPatrimonWithAccount } from 'modules/conciliations/interfaces/response/patrimony.interface';
import { useRowSelect } from '@global/providers/RowSelectProvider';
import React, { useEffect } from 'react';
import { Virtualizer } from '@tanstack/react-virtual';

interface Props {
	handleCollapse: (codigo: string) => void;
	expandedRow: string;
	dataTablePatrimony: IPatrimonWithAccount[];
}

export const TablePatrimonyRows = ({
	dataTablePatrimony,
	expandedRow,
	handleCollapse,
}: Props) => {
	const { selectRow, handleSelectRow } = useRowSelect();

	return (
		<TableBody sx={{ backgroundColor: '#FFFFFF' }}>
			{dataTablePatrimony?.map((row) => (
				<React.Fragment key={row.code}>
					<TableRow
						className={`${
							selectRow.includes(row.accounts[0]) ? 'bg-skyblue-150' : ''
						}`}>
						<TableCell>
							<div className='flex flex-col items-center gap-2'>
								<h3 className='text-center'>TOTAL: ({row.accounts.length})</h3>
								<CustomCheckbox
									checked={selectRow.includes(row.accounts[0])}
									onChange={() => handleSelectRow(row.accounts[0])}
								/>
								<button onClick={() => handleCollapse(row.code)}>
									<ArrowDownIcon />
								</button>
							</div>
						</TableCell>
						<TableCell align='center'>
							{row.code} - {row.library}
						</TableCell>
						<TableCell align='center'>{row.company}</TableCell>
						<TableCell align='center'>{row.startDate}</TableCell>
						<TableCell align='center'>{row.endDate}</TableCell>
						<TableCell align='center'>{row.accounts[0].nlar20}</TableCell>
						<TableCell align='center'>{row.accounts[0].currency}</TableCell>
						<TableCell align='center'>{row.accounts[0].ccta20}</TableCell>
						<TableCell align='center'>
							{row.accounts[0].configuration}
						</TableCell>
						<TableCell align='center'>{row.accounts[0].lastLoad}</TableCell>
					</TableRow>
					<TableAccountCollapse
						accounts={row.accounts.filter((_, index) => index !== 0)}
						open={expandedRow === row.code}
					/>
				</React.Fragment>
			))}
		</TableBody>
	);
};
