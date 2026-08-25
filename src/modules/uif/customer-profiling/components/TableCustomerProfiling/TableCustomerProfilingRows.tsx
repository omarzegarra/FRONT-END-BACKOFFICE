import React from 'react';
import { EyeIcon } from '@global/icons';
import { TableBody, TableCell, TableRow } from '@mui/material';
import { EditRegimenModal } from '../EditRegimenModal/EditRegimenModal';
import { useTableCustomerProfilingRows } from './useTableCustomerProfilingRows';
import { ModalReasons } from '../ModalReasons/ModalReasons';
import { ModalDetails } from '../ModalDetails/ModalDetails';

export const TableCustomerProfilingRows = () => {
	const {
		openReasons,
		openDetails,
		openEditRegimen,
		handleToggleReasons,
		handleToggleDetails,
		handleToggleEditRegimen,
	} = useTableCustomerProfilingRows();

	return (
		<>
			<EditRegimenModal
				open={openEditRegimen}
				onClose={handleToggleEditRegimen}
			/>

			<ModalReasons
				open={openReasons}
				onClose={handleToggleReasons}
			/>

			<ModalDetails
				open={openDetails}
				onClose={handleToggleDetails}
			/>

			<TableBody sx={{ backgroundColor: '#FFFFFF' }}>
				{Array.from({ length: 3 })?.map((row, i) => (
					<React.Fragment key={i}>
						<TableRow>
							<TableCell align='center'></TableCell>
							<TableCell align='center'>23044</TableCell>
							<TableCell align='center'>DNI</TableCell>
							<TableCell align='center'>068822876</TableCell>
							<TableCell align='center'>
								Aguirre Salinas German Alejandro
							</TableCell>
							<TableCell align='center'>
								GRUPO CORIL SOCIEDAD AGENTE DE BOLSA S.A.
							</TableCell>
							<TableCell align='center'>
								<button
									className='underline text-blue-500 font-medium'
									onClick={handleToggleEditRegimen}>
									Editar
								</button>
							</TableCell>
							<TableCell align='center'>APROBAR POR GERENCIA</TableCell>
							<TableCell align='center'>
								<div className='flex justify-center'>
									<button
										className='bg-blue-500 bg-opacity-25 text-white text-xs font-normal py-3 px-3 flex items-center justify-center rounded-[10px] gap-x-1 hover:bg-opacity-100 transition-all duration-300'
										onClick={handleToggleReasons}>
										Ver
										<EyeIcon sx={{ fontSize: '14px' }} />
									</button>
								</div>
							</TableCell>
							<TableCell align='center'>
								<div className='flex justify-center'>
									<button
										className='bg-blue-500 bg-opacity-25 text-white text-xs font-normal py-3 px-3 flex items-center justify-center rounded-[10px] gap-x-1 hover:bg-opacity-100 transition-all duration-300'
										onClick={handleToggleDetails}>
										Ver
										<EyeIcon sx={{ fontSize: '14px' }} />
									</button>
								</div>
							</TableCell>
						</TableRow>
					</React.Fragment>
				))}
			</TableBody>
		</>
	);
};
