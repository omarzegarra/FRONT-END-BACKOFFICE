'use client';

import { TableRow } from '@mui/material';
import { useRowEditLetter } from './useRowEditLetter';

import { currencyFormat } from '@global/utils/currencyFormat';
import { FilePreview } from '@ui/Atoms/FilePreview/FilePreview';
import { FolderCloseIcon } from '@global/icons';
import { RowEditActions } from './RowEditActions';
import { IValuesCustodyLetter } from 'modules/values/interfaces/response/custody-letter.interface';
import { FileUploadModal } from '../../../../../components/FileUpload/FileUploadModal';
import { VirtualItem, Virtualizer } from '@tanstack/react-virtual';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { TABLE_COLUMNS_EDIT_LETTER } from 'modules/values/consts/colums.const';

const cols = TABLE_COLUMNS_EDIT_LETTER;

interface Props {
	data: IValuesCustodyLetter;
	virtualRow: VirtualItem;
	virtualizer: Virtualizer<HTMLDivElement, HTMLTableRowElement>;
}

export const RowEditLetter = ({ data, virtualRow, virtualizer }: Props) => {
	const {
		onSetValueData,
		handleDelete,
		handleTogglePreview,
		isPreview,
		handleToggleModalUpload,
		isOpenModalUpload,
		handleUploadFileValue,
		isPendingUploadFile,
	} = useRowEditLetter(data);

	return (
		<>
			{data.isExistUploadFile && (
				<FilePreview
					open={isPreview}
					handleClose={handleTogglePreview}
					fileUrl={data.uriUploadFile}
				/>
			)}

			{isOpenModalUpload && (
				<FileUploadModal
					isPending={isPendingUploadFile}
					open={isOpenModalUpload}
					uploadFile={handleUploadFileValue}
					isExistFile={data.isExistUploadFile}
					onClose={handleToggleModalUpload}
				/>
			)}

			<TableRow
				data-index={virtualRow.index}
				ref={virtualizer.measureElement}
				style={{
					transform: `translateY(${virtualRow.start}px)`,
					position: 'absolute',
					width: '100%',
					backgroundColor: '#FFF',
					display: 'flex',
				}}
				sx={{ '& > td': { minWidth: 0, fontSize: '0.75rem' } }}>
				<CustomTableCell
					align='center'
					sx={{ flex: `0 1 ${cols[0].width}` }}
					className='hover:bg-[#D2E3F6] transition-colors duration-300 cursor-pointer'
					onClick={handleTogglePreview}>
					{data.valueCode ? (
						<div className='flex items-center gap-2 justify-center'>
							<FolderCloseIcon />
							{data.valueCode}
						</div>
					) : null}
				</CustomTableCell>
				<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[1].width}` }}>
					{data.memotechnical}
				</CustomTableCell>
				<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[2].width}` }}>
					{data.typeDocDescription}
				</CustomTableCell>
				<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[3].width}` }}>
					{data.docNumberValue}
				</CustomTableCell>
				<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[4].width}` }}>
					{data.amountValue
						? `${data.descCurrencyValue} ${currencyFormat(data.amountValue)}`
						: null}
				</CustomTableCell>
				<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[5].width}` }}>
					{data.codRequiredValue} - {data.nameRequiredValue}
				</CustomTableCell>
				<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[6].width}` }}>
					{data.dateIssueValue}
				</CustomTableCell>
				<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[7].width}` }}>
					{data.dateExpirationValue}
				</CustomTableCell>
				<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[8].width}` }}>
					{data.descStateValue}
				</CustomTableCell>
				<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[9].width}` }}>
					{data.dateConf1Value}
				</CustomTableCell>
				<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[10].width}` }}>
					{data.valueCode ? (
						<RowEditActions
							onEdit={() => onSetValueData(data)}
							onDelete={() => handleDelete(data.valueCode, data.userRegValue)}
							onUpload={handleToggleModalUpload}
						/>
					) : null}
				</CustomTableCell>
			</TableRow>
		</>
	);
};
