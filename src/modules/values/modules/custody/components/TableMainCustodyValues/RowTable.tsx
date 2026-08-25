import {
	ArrowDownIcon,
	DocumentTextIcon,
	DocumentUploadIcon,
	MessageEditIcon,
} from '@global/icons';
import { TableRow } from '@mui/material';
import { useEffect, useState } from 'react';

import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { useRowSelection } from '@global/providers/RowSelectionProvider';

import { ModalInvoices } from '../ModalInvoices/ModalInvoices';
import { BoxStatusOperation } from '@ui/Atoms/BoxStatusOperation/BoxStatusOperation';
import { ModalCommentsStatus } from '@ui/Atoms/ModalCommentsStatus/ModalCommentsStatus';
import { ModalSendLetter } from '../ModalSendLetter/ModalSendLetter';
import { ModalManagementHistory } from '@ui/Atoms/ModalManagementHistory/ModalManagementHistory';
import { currencyFormat } from '@global/utils/currencyFormat';
import { DocumentViewer } from 'modules/values/modules/custody/components/DocumentViewer/DocumentViewer';
import {
	ICustodyLetter,
	SelectedCodes,
} from 'modules/values/interfaces/response/custody-letter.interface';
import { useEditNumber } from '../../hooks/useEditNumber';
import { ModalEditNumber } from 'modules/values/components/ModalEditNumber/ModalEditNumber';
import { CollapseTableCustody } from '../CollapseTableCustody/CollapseTableCustody';
import { FilePreview } from '@ui/Atoms/FilePreview/FilePreview';
import { VirtualItem, Virtualizer } from '@tanstack/react-virtual';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { FileUploadModal } from 'modules/values/components/FileUpload/FileUploadModal';
import { TABLE_COLUMNS_CUSTODY } from '../const/table-columns';	

const cols = TABLE_COLUMNS_CUSTODY;

interface Props {
	data: ICustodyLetter;
	virtualRow: VirtualItem;
	rowVirtualizer: Virtualizer<HTMLDivElement, HTMLTableRowElement>;
}

export const RowTable = ({ data, virtualRow, rowVirtualizer }: Props) => {
	const [selectedCodes, setSelectedCodes] = useState<SelectedCodes>(null);
	const [open, setOpen] = useState(false);

	const { handleSelectRow, selectRow } = useRowSelection();

	const {
		editNumber: isOpenEditNumber,
		handleCloseEditNumber,
		handleCloseUploadInvoices,
		handleOpenUploadInvoices,
		uploadInvoices: isOpenUploadInvoices,
		documentViewer: isOpenDocumentViewer,
		handelOpenDocumentViewer,
		handleCloseDocumentViewer,
		commentsStatus: isOpenCommentsStatus,
		handleOpenCommentsStatus,
		handleCloseCommentsStatus,
		currentValue,
		handleOpenEditNumber,
		handleCloseManagementHistory,
		handleOpenManagementHistory,
		isOpenManagementHistory,
		sendLetter,
		filePreview,
		handleOpenFilePreview,
		fileUploadValueModal,
		handleUploadFileValue,
		isPendingUploadFile,
	} = useEditNumber(data);

	useEffect(() => {
		setSelectedCodes({
			companyCode: data.companyCode,
			letterCode: data.letterCode,
			userRegLetter: data.userRegLetter,
		});
	}, [data]);

	return (
		<>
			{sendLetter.open && (
				<ModalSendLetter
					open={sendLetter.open}
					codes={selectedCodes}
					handleClose={sendLetter.closeModal}
				/>
			)}
			{isOpenCommentsStatus && (
				<ModalCommentsStatus
					codes={selectedCodes}
					currentValue={currentValue}
					open={isOpenCommentsStatus}
					onClose={handleCloseCommentsStatus}
					queryName='get-custody'
				/>
			)}
			{isOpenManagementHistory && (
				<ModalManagementHistory
					codes={selectedCodes}
					currentValue={currentValue}
					open={isOpenManagementHistory}
					onClose={handleCloseManagementHistory}
				/>
			)}
			{isOpenEditNumber && (
				<ModalEditNumber
					codes={selectedCodes}
					open={isOpenEditNumber}
					currentValue={currentValue}
					username={data.nameCustomer}
					handleClose={handleCloseEditNumber}
				/>
			)}
			{isOpenUploadInvoices && (
				<ModalInvoices
					codes={selectedCodes}
					open={isOpenUploadInvoices}
					handleClose={handleCloseUploadInvoices}
				/>
			)}
			{isOpenDocumentViewer && (
				<DocumentViewer
					codes={selectedCodes}
					open={isOpenDocumentViewer}
					onClose={handleCloseDocumentViewer}
				/>
			)}
			{filePreview.open && (
				<FilePreview
					open={filePreview.open}
					handleClose={filePreview.closeModal}
					fileUrl={currentValue.uriUploadFile}
				/>
			)}
			{fileUploadValueModal.open && (
				<FileUploadModal
					open={fileUploadValueModal.open}
					isPending={isPendingUploadFile}
					uploadFile={handleUploadFileValue}
					isExistFile={false}
					onClose={fileUploadValueModal.closeModal}
				/>
			)}

			<tbody
				data-index={virtualRow.index}
				ref={rowVirtualizer.measureElement as any}
				style={{
					transform: `translateY(${virtualRow.start}px)`,
					position: 'absolute',
					width: '100%'
				}}>
				<TableRow
					className={`${selectRow.includes(data) ? 'bg-skyblue-150' : 'bg-white'}`}
					style={{ width: '100%', display: 'flex' }}
					sx={{ '& > td': { minWidth: 0, fontSize: '0.75rem' } }}
				>
					{/* filter - cols[0] = 4% */}
					<CustomTableCell align='center' sx={{ width: cols[0].width, flex: `0 1 ${cols[0].width}` }}>
						<div className='flex flex-col items-center'>
							<h3>TOTAL: ({data.numberValues})</h3>
							<CustomCheckbox
								checked={selectRow.includes(data)}
								onChange={() => handleSelectRow(data)}
							/>
							<button onClick={() => setOpen(!open)}>
								<ArrowDownIcon sx={{}} />
							</button>
						</div>
					</CustomTableCell>

					{/* cardNumber - cols[1] = 8% */}
					<CustomTableCell
						align='center'
						sx={{ width: cols[1].width, flex: `0 1 ${cols[1].width}` }}
					>
						<div className='flex flex-col gap-4 items-center'>
							<div
								className='flex items-center gap-1 cursor-pointer hover:bg-skyblue-150 transition-all duration-300'
								onClick={handelOpenDocumentViewer}
							>
								<DocumentTextIcon sx={{ marginRight: '10px' }} />
								{data.letterCode}
							</div>
							<DocumentUploadIcon
								onClick={sendLetter.openModal}
								sx={{ width: '25px', height: '25px', color: 'blue.200', cursor: 'pointer' }}
							/>
						</div>
					</CustomTableCell>

					{/* date - cols[2] = 8% */}
					<CustomTableCell align='center' sx={{ width: cols[2].width, flex: `0 1 ${cols[2].width}` }}>
						{data.dateRegLetter}
						<br />
						{data.hourRegLetter}
					</CustomTableCell>

					{/* customer - cols[3] = 15% */}
					<CustomTableCell align='center' sx={{ width: cols[3].width, flex: `0 1 ${cols[3].width}` }}>
						{data.customerCode} - {data.nameCustomer}
					</CustomTableCell>

					{/* valueNumber - cols[5] = 8% */}
					<CustomTableCell align='center' sx={{ width: cols[4].width, flex: `0 1 ${cols[4].width}` }}>
						<div className='flex flex-col gap-4 items-center'>
							<div
								className='flex items-center gap-1 cursor-pointer'
								onClick={() => data.values[0].isExistUploadFile && handleOpenFilePreview(data.values[0])}
							>
								<DocumentTextIcon sx={{ marginRight: '10px' }} />
								{data.values[0].valueCode}
							</div>
							<DocumentUploadIcon
								onClick={() => fileUploadValueModal.openModal(data.values[0])}
								sx={{ width: '25px', height: '25px', color: 'blue.200', cursor: 'pointer' }}
							/>
						</div>
					</CustomTableCell>

					{/* valueType - cols[6] = 5% */}
					<CustomTableCell
						align='center'
						sx={{ width: cols[5].width, flex: `0 1 ${cols[5].width}` }}
						className='hover:bg-skyblue-150 cursor-pointer transition-all duration-300'
						onClick={() => handleOpenEditNumber(data.values[0])}
					>
						<div className='flex flex-col gap-y-2 items-center justify-center'>
							<MessageEditIcon sx={{ color: '#292D32', fontSize: '24px' }} />
							{data.values[0].memotechnical} {data.values[0].isinValue}
						</div>
					</CustomTableCell>

					{/* type - cols[7] = 6% */}
					<CustomTableCell align='center' sx={{ width: cols[6].width, flex: `0 1 ${cols[6].width}` }}>
						<span className='underline decoration-solid'>
							{data.values[0].typeDocDescription}
						</span>
					</CustomTableCell>

					{/* documentNumber - cols[8] = 8% */}
					<CustomTableCell align='center' sx={{ width: cols[7].width, flex: `0 1 ${cols[7].width}` }}>
						{data.values[0].docNumberValue}
					</CustomTableCell>

					{/* amount - cols[9] = 8% */}
					<CustomTableCell align='center' sx={{ width: cols[8].width, flex: `0 1 ${cols[8].width}` }}>
						{data.values[0].descCurrencyValue}{' '}
						{currencyFormat(data.values[0].amountValue)}
					</CustomTableCell>

					{/* obligated - cols[10] = 6% */}
					<CustomTableCell align='center' sx={{ width: cols[9].width, flex: `0 1 ${cols[9].width}` }}>
						{data.values[0].codRequiredValue} - {data.values[0].nameRequiredValue}
					</CustomTableCell>

					{/* issueDate - cols[11] = 8% */}
					<CustomTableCell align='center' sx={{ width: cols[10].width, flex: `0 1 ${cols[10].width}` }}>
						{data.values[0].dateIssueValue}
					</CustomTableCell>

					{/* dueDate - cols[12] = 8% */}
					<CustomTableCell align='center' sx={{ width: cols[11].width, flex: `0 1 ${cols[11].width}` }}>
						{data.values[0].dateExpirationValue}
					</CustomTableCell>

					{/* status - cols[13] = 6% */}
					<CustomTableCell align='center' sx={{ width: cols[12].width, flex: `0 1 ${cols[12].width}` }}>
						<div className='flex flex-col items-center justify-center gap-y-3'>
							<BoxStatusOperation status={+data.values[0].codeStateValue} />
							<span style={{ fontSize: '10px' }}>
								{data.values[0].dateConf1Value} {data.values[0].hourConf1Value}
							</span>
						</div>
					</CustomTableCell>
				</TableRow>
				{open && (
					<CollapseTableCustody
						open={open}
						values={data.values.filter((_, index) => index !== 0)}
						handleEditnumber={handleOpenEditNumber}
						handleCommentsStatus={handleOpenCommentsStatus}
						handleManagementHistory={handleOpenManagementHistory}
						handleOpenFilePreview={handleOpenFilePreview}
						handleUploadFileValue={fileUploadValueModal.openModal}
					/>
				)}
			</tbody>
		</>
	);
};