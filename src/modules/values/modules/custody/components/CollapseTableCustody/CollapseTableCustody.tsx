import { Collapse, TableRow } from '@mui/material';
import {
	DocumentTextIcon,
	DocumentUploadIcon,
	MessageEditIcon,
} from '@global/icons';
import { BoxStatusOperation } from '@ui/Atoms/BoxStatusOperation/BoxStatusOperation';
import {
	ICustodyLetter,
	IValuesCustodyLetter,
} from 'modules/values/interfaces/response/custody-letter.interface';
import { currencyFormat } from '@global/utils/currencyFormat';
import { useRowSelection } from '@global/providers/RowSelectionProvider';
import { TABLE_COLUMNS_CUSTODY } from '../const/table-columns';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';

const cols = TABLE_COLUMNS_CUSTODY;

const CELL_STYLE = (width: string): React.CSSProperties => ({
	flex: `0 1 ${width}`,
	minWidth: 0,
	padding: '16px',
	boxSizing: 'border-box',
	textAlign: 'center',
	whiteSpace: 'normal',
	overflowWrap: 'break-word',
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	fontSize: '0.75rem',
});

interface Props {
	open: boolean;
	values: IValuesCustodyLetter[];
	handleEditnumber?: (value: IValuesCustodyLetter) => void;
	handleCommentsStatus?: (value: IValuesCustodyLetter) => void;
	handleManagementHistory?: (value: IValuesCustodyLetter) => void;
	handleOpenFilePreview?: (value: IValuesCustodyLetter) => void;
	handleUploadFileValue?: (value: IValuesCustodyLetter) => void;
	letter?: ICustodyLetter;
}

export const CollapseTableCustody = ({
	open,
	values,
	handleEditnumber,
	handleCommentsStatus,
	handleOpenFilePreview,
	handleUploadFileValue,
	letter,
}: Props) => {
	const { selectRow } = useRowSelection();
	const indexLetter = selectRow.indexOf(letter);

	return (
		<TableRow style={{ display: 'flex', width: '100%' }}>
			<CustomTableCell style={{ padding: 0, flex: '1 1 auto' }} colSpan={13}>
				<Collapse in={open} timeout='auto' unmountOnExit>
					<div
						className='overflow-y-auto'
						style={{ maxHeight: values.length > 10 ? '400px' : 'none', width: '100%' }}>
						{values.map((data, index) => (
							<div
								key={data.valueCode ?? index}
								style={{
									display: 'flex',
									width: '100%',
									backgroundColor: selectRow[indexLetter]?.values?.includes(data)
										? '#D2E3F6'
										: 'white',
									borderBottom: '1px solid #E7E9EB',
								}}>

								{/* Spacer cols[0..3] */}
								<div style={CELL_STYLE(cols[0].width)} />
								<div style={CELL_STYLE(cols[1].width)} />
								<div style={CELL_STYLE(cols[2].width)} />
								<div style={CELL_STYLE(cols[3].width)} />

								{/* Nro. Valor - cols[4] */}
								<div style={CELL_STYLE(cols[4].width)}>
									<div className='flex flex-col gap-4 items-center'>
										<div
											className='flex items-center gap-1'
											onClick={() => data.isExistUploadFile && handleOpenFilePreview?.(data)}>
											<DocumentTextIcon sx={{ marginRight: '10px' }} />
											{data.valueCode}
										</div>
										<DocumentUploadIcon
											onClick={() => handleUploadFileValue?.(data)}
											sx={{ width: '25px', height: '25px', color: 'blue.200', cursor: 'pointer' }}
										/>
									</div>
								</div>

								{/* Inversión - cols[5] */}
								<div
									style={CELL_STYLE(cols[5].width)}
									className='hover:bg-skyblue-150 cursor-pointer transition-all duration-300'
									onClick={() => handleEditnumber?.(data)}>
									<div className='flex flex-col gap-y-2 items-center justify-center'>
										<MessageEditIcon sx={{ color: '#292D32', fontSize: '24px' }} />
										{data.memotechnical} {data.isinValue}
									</div>
								</div>

								{/* Tipo - cols[6] */}
								<div style={CELL_STYLE(cols[6].width)}>
									<span className='underline decoration-solid'>
										{data.typeDocDescription}
									</span>
								</div>

								{/* Nro. Doc - cols[7] */}
								<div style={CELL_STYLE(cols[7].width)}>
									{data.docNumberValue}
								</div>

								{/* Importe - cols[8] */}
								<div style={CELL_STYLE(cols[8].width)}>
									{data.descCurrencyValue}{' '}
									{currencyFormat(data.amountValue)}
								</div>

								{/* Obligado - cols[9] */}
								<div style={CELL_STYLE(cols[9].width)}>
									{data.codRequiredValue} - {data.nameRequiredValue}
								</div>

								{/* Fec.Emi - cols[10] */}
								<div style={CELL_STYLE(cols[10].width)}>
									{data.dateIssueValue}
								</div>

								{/* Fec.Venc - cols[11] */}
								<div style={CELL_STYLE(cols[11].width)}>
									{data.dateExpirationValue}
								</div>

								{/* Estado - cols[12] */}
								<div style={CELL_STYLE(cols[12].width)}>
									<div className='flex flex-col items-center justify-center gap-y-3'>
										<BoxStatusOperation status={+data.codeStateValue} />
										<span style={{ fontSize: '10px' }}>
											{data.dateConf1Value} {data.hourConf1Value}
										</span>
									</div>
								</div>

							</div>
						))}
					</div>
				</Collapse>
			</CustomTableCell>
		</TableRow>
	);
};
