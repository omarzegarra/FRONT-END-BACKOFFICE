import { DocumentTextIcon, EyeIcon, FolderOpenIcon } from '@global/icons';
import { TableBody, TableCell, TableRow } from '@mui/material';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import React from 'react';
import { useTableUifReports } from './useTableUifReports';
import { ModalProfileCustomer } from '../ModalProfileCustomer/ModalProfileCustomer';

export const TableUifReportsRows = () => {
	const { handleToggleProfile, openProfile } = useTableUifReports();

	return (
		<>
			<ModalProfileCustomer
				open={openProfile}
				onClose={handleToggleProfile}
			/>

			<TableBody sx={{ backgroundColor: '#FFFFFF' }}>
				{Array.from({ length: 5 })?.map((row, i) => (
					<React.Fragment key={i}>
						<TableRow>
							<TableCell align='center'>
								<CustomCheckbox />
							</TableCell>
							<TableCell align='center'>Item 1</TableCell>
							<TableCell align='center'>Item 1</TableCell>
							<TableCell align='center'>Categoría 1</TableCell>
							<TableCell align='center'>
								<DocumentTextIcon />
							</TableCell>
							<TableCell align='center'>
								<DocumentTextIcon />
							</TableCell>
							<TableCell
								align='center'
								className='flex items-center justify-center gap-3'>
								<FolderOpenIcon />
								<div className='flex justify-center'>
									<button
										className='bg-blue-500 bg-opacity-25 text-white text-xs font-normal p-2 flex items-center justify-center rounded-[10px] gap-x-1 hover:bg-opacity-100 transition-all duration-300'
										onClick={handleToggleProfile}>
										<EyeIcon sx={{ fontSize: '20px' }} />
									</button>
								</div>
							</TableCell>
							<TableCell
								align='center'
								className='space-y-4'>
								<span className='block'>Item 1</span>
								<button className='underline text-blue-500 font-medium'>
									Editar
								</button>
							</TableCell>
							<TableCell align='center'>Categoría 1</TableCell>
							<TableCell align='center'>Categoría 1</TableCell>
						</TableRow>
					</React.Fragment>
				))}
			</TableBody>
		</>
	);
};
