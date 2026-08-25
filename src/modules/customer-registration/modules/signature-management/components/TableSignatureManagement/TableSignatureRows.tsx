import React from 'react';
import { TableBody, TableCell, TableRow } from '@mui/material';
import { PencilEditIcon } from '@global/icons';
import { ISignatoryCorpFormat } from '../../interfaces/signature-corp-response.interface';
import { SwitchChangeStatus } from '../SwitchChangeStatus/SwitchChangeStatus';

interface Props {
	dataTable: ISignatoryCorpFormat[];
	handleOpenModal?: (data: ISignatoryCorpFormat) => void;
}

export const TableSignatureRows = ({
	dataTable = [],
	handleOpenModal,
}: Props) => {
	return (
		<>
			<TableBody sx={{ backgroundColor: '#FFFFFF' }}>
				{dataTable?.map((row) => (
					<React.Fragment key={row.idSigner}>
						<TableRow>
							<TableCell align='center'></TableCell>
							<TableCell align='center'>{row.name}</TableCell>
							<TableCell align='center'>{row.charge}</TableCell>
							<TableCell align='center'>{row.descDocType}</TableCell>
							<TableCell align='center'>{row.docNumber}</TableCell>
							<TableCell align='center'>{row.email}</TableCell>
							<TableCell align='center'>
								<div className='flex items-center justify-center'>
									<SwitchChangeStatus
										name={row.name}
										status={row.status}
										idSigner={row.idSigner}
									/>
								</div>
							</TableCell>
							<TableCell align='center'>
								<button onClick={() => handleOpenModal(row)}>
									<PencilEditIcon />
								</button>
							</TableCell>
						</TableRow>
					</React.Fragment>
				))}
			</TableBody>
		</>
	);
};
