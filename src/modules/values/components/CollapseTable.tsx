import { Collapse, Table, TableHead, TableRow } from '@mui/material';
import {
	DocumentTextIcon,
	DocumentUploadIcon,
	MessageEditIcon,
} from '@global/icons';
import { BoxStatusOperation } from '@ui/Atoms/BoxStatusOperation/BoxStatusOperation';
import { ButtonComments } from '@ui/Atoms/ButtonComments/ButtonComments';
import {
	ICustodyLetter,
	IValuesCustodyLetter,
} from '../interfaces/response/custody-letter.interface';
import { currencyFormat } from '@global/utils/currencyFormat';
import { useRowSelection } from '@global/providers/RowSelectionProvider';
import { TABLE_COLUMNS_OPERATIONS } from '../modules/operations/const/table-columns';
import { useVirtualizedRows } from '@global/hooks/useVirtualizedRows';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';

interface Props {
	open: boolean;
	values: IValuesCustodyLetter[];
	handleEditnumber?: (value: IValuesCustodyLetter) => void;
	handleCommentsStatus?: (value: IValuesCustodyLetter) => void;
	handleManagementHistory?: (value: IValuesCustodyLetter) => void;
	handleOpenMassiveIndividual?: (value: IValuesCustodyLetter) => void;
	handleOpenFilePreview?: (value: IValuesCustodyLetter) => void;
	letter?: ICustodyLetter;
	handleUploadFileValue?: (value: IValuesCustodyLetter) => void;
}

export const CollapseTable = ({
	open,
	values,
	handleEditnumber,
	handleCommentsStatus,
	handleManagementHistory,
	handleOpenMassiveIndividual,
	handleOpenFilePreview,
	handleUploadFileValue,
	letter,
}: Props) => {
	const { selectRow } = useRowSelection();

	const indexLetter = selectRow.indexOf(letter);

	const { parentRef, virtualizer } = useVirtualizedRows({
		items: values,
		estimateSize: 109,
	});

	return (
		<TableRow>
			<CustomTableCell
				style={{ padding: 0 }}
				colSpan={15}>
				<Collapse
					in={open}
					timeout='auto'
					unmountOnExit>
					<div
						ref={parentRef}
						className='overflow-y-auto'
						style={{
							height: values.length > 10 ? '400px' : 'auto',
						}}>
						<Table
							sx={{ tableLayout: 'fixed', width: '100%' }}
							size='small'>
							<TableHead>
								<TableRow>
									{TABLE_COLUMNS_OPERATIONS.map((col) => (
										<CustomTableCell
											key={col.key}
											width={col.width}
											height={0}
											sx={{
												border: 'none',
												padding: 0,
											}}
										/>
									))}
								</TableRow>
							</TableHead>
							<CustomTableBody virtualizer={virtualizer}>
								{virtualizer.getVirtualItems().map((virtualRow) => {
									const data = values[virtualRow.index];
									return (
										<TableRow
											data-index={virtualRow.index}
											ref={virtualizer.measureElement}
											className={`${
												selectRow[indexLetter]?.values?.includes(data)
													? 'bg-skyblue-150'
													: ''
											} `}
											style={{
												position: 'absolute',
												width: '100%',
												transform: `translateY(${virtualRow.start}px)`,
												backgroundColor: 'white',
											}}
											key={data.valueCode}>
											<CustomTableCell width={668}></CustomTableCell>
											<CustomTableCell
												align='center'
												width={150}>
												<div className='flex flex-col gap-4 items-center'>
													<div
														className='flex items-center gap-1'
														onClick={() =>
															data.isExistUploadFile &&
															handleOpenFilePreview(data)
														}>
														<DocumentTextIcon
															sx={{
																marginRight: '10px',
															}}
														/>
														{data.valueCode}
													</div>

													<DocumentUploadIcon
														onClick={() => handleUploadFileValue(data)}
														sx={{
															width: '25px',
															height: '25px',
															color: 'blue.200',
															cursor: 'pointer',
														}}
													/>
												</div>
											</CustomTableCell>
											<CustomTableCell
												width={140}
												align='center'
												className='hover:bg-skyblue-150 cursor-pointer transition-all duration-300'
												onClick={() => handleEditnumber(data)}>
												<div className='flex flex-col gap-y-2 items-center justify-center'>
													<MessageEditIcon
														sx={{ color: '#292D32', fontSize: '24px' }}
													/>
													{data.memotechnical} {data.isinValue}
												</div>
											</CustomTableCell>
											<CustomTableCell
												width={140}
												align='center'>
												<span className='underline decoration-solid'>
													{data.typeDocDescription}
												</span>
											</CustomTableCell>
											<CustomTableCell
												width={140}
												align='center'>
												{data.docNumberValue}
											</CustomTableCell>
											<CustomTableCell
												width={140}
												align='center'>
												{data.descCurrencyValue}{' '}
												{currencyFormat(data.amountValue)}
											</CustomTableCell>
											<CustomTableCell
												width={140}
												align='center'>
											{data.codRequiredValue} -	{data.nameRequiredValue}
											</CustomTableCell>
											<CustomTableCell
												width={120}
												align='center'>
												{data.dateIssueValue}
											</CustomTableCell>
											<CustomTableCell
												width={120}
												align='center'>
												{data.dateExpirationValue}
											</CustomTableCell>
											<CustomTableCell
												width={268}
												align='center'>
												<div className='flex flex-col items-center justify-center gap-y-3'>
													<BoxStatusOperation status={+data.codeStateValue} />
													<ButtonComments
														onclick={() => handleCommentsStatus(data)}
														coment={data.numComentValue}
													/>
												</div>
											</CustomTableCell>
											<CustomTableCell
												width={180}
												align='center'>
												<div className='flex justify-center'>
													<div className='flex flex-col gap-y-2'>
														<h4
															className={`${
																handleOpenMassiveIndividual
																	? 'cursor-pointer underline'
																	: ''
															}`}
															onClick={() =>
																handleOpenMassiveIndividual
																	? handleOpenMassiveIndividual(data)
																	: null
															}>
															{data.desFlagConf1Value}
														</h4>
														{data.hourConf1Value}
													</div>
												</div>
											</CustomTableCell>
										</TableRow>
									);
								})}
							</CustomTableBody>
						</Table>
					</div>
				</Collapse>
			</CustomTableCell>
		</TableRow>
	);
};
