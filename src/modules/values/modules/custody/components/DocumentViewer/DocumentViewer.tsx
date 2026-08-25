import { EyeIcon, ReceiptEditIcon, TrashIcon } from '@global/icons';
import {
	Box,
	CircularProgress,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
} from '@mui/material';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useDocumentViewer } from './useDocumentViewer';
import { FilePreview } from '@ui/Atoms/FilePreview/FilePreview';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { SelectedCodes } from 'modules/values/interfaces/response/custody-letter.interface';

interface Props {
	open: boolean;
	onClose: () => void;
	codes: SelectedCodes;
}

export const DocumentViewer = ({ onClose, open, codes }: Props) => {
	const {
		invoicesListQuery,
		handleCloseViewDocument,
		handleOpenViewDocument,
		isViewDocument,
		handleDeleteLetter,
		handleChangeSelectedLetter,
		selectedLetter,
		isPendingDelete,
		downloadFile,
		selectedFile,
	} = useDocumentViewer(codes);

	return (
		<CustomModal
			width='671px'
			open={open}
			onClose={onClose}>
			{selectedFile && (
				<FilePreview
					open={isViewDocument}
					fileUrl={selectedFile}
					handleClose={handleCloseViewDocument}
				/>
			)}

			<div className='flex items-center justify-center text-blue-600 gap-x-8 mt-[25px]'>
				<ReceiptEditIcon className='text-[25px]' />
				<h3 className='font-medium text-xl'>Lista de Documentos</h3>
			</div>
			<TableContainer className='mt-5'>
				<Table>
					<TableHead className='bg-skyblue-250'>
						<TableRow>
							<TableCell
								sx={{ fontWeight: '500' }}
								align='center'>
								Fecha
							</TableCell>
							<TableCell
								sx={{ fontWeight: '500' }}
								align='center'>
								Hora
							</TableCell>
							<TableCell
								sx={{ fontWeight: '500' }}
								align='center'>
								Usuario
							</TableCell>
							<TableCell
								sx={{ fontWeight: '500' }}
								align='center'>
								Archivo
							</TableCell>
						</TableRow>
					</TableHead>
					<TableBody className='bg-gray-150'>
						{!invoicesListQuery.isFetching &&
						invoicesListQuery.data.length > 0 ? (
							invoicesListQuery?.data.map((item) => (
								<TableRow key={item.regTime}>
									<TableCell
										align='center'
										className='border-none'>
										<div className='flex items-center justify-center gap-x-2'>
											<CustomCheckbox
												checked={selectedLetter?.url === item.fileLetterUrl}
												onChange={() =>
													handleChangeSelectedLetter({
														name: item.docNumber,
														url: item.fileLetterUrl,
													})
												}
											/>
											<span>{item.regDate}</span>
										</div>
									</TableCell>
									<TableCell
										align='center'
										className='border-none'>
										{item.regTime}
									</TableCell>
									<TableCell
										align='center'
										className='border-none'>
										{item.regUserName}
									</TableCell>
									<TableCell
										align='center'
										className='border-none'>
										<div className='flex items-center justify-center gap-x-2'>
											<button
												className='flex items-center justify-center w-6 h-6 rounded-[10px] bg-[#B2D0FF]'
												onClick={() =>
													handleOpenViewDocument(item.fileLetterUrl)
												}
												disabled={isPendingDelete}>
												<EyeIcon className='text-base text-white' />
											</button>

											<span className='underline  decoration-solid'>
												{item.docNumber}
											</span>
											<button
												className='flex items-center justify-center w-6 h-6 rounded-[10px] bg-[#FDE6E6]'
												onClick={() => handleDeleteLetter(item.docNumber)}
												disabled={isPendingDelete}>
												<TrashIcon className='text-base text-red-100' />
											</button>
										</div>
									</TableCell>
								</TableRow>
							))
						) : !invoicesListQuery.isFetching &&
						  invoicesListQuery.data.length === 0 ? (
							<TableRow className='border-none'>
								<TableCell align='center'>
									<span className='absolute left-1/2 -translate-x-1/2  text-sm md:text-lg'>
										No hay registros
									</span>
								</TableCell>
							</TableRow>
						) : (
							<TableRow className='border-none relative'>
								<TableCell
									align='center'
									className='overflow-hidden m-0 p-8'>
									<CircularProgress
										className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'
										size={20}
									/>
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
			</TableContainer>

			<CustomButton
				disabled={selectedLetter?.name === '' || isPendingDelete}
				className='w-full mt-10'
				onClick={downloadFile}>
				Descargar
			</CustomButton>
		</CustomModal>
	);
};
