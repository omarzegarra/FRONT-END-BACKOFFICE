'use client';

import { Box, CircularProgress, TableRow } from '@mui/material';
import { useEscapeKey } from '../../../../hooks/useEscapeKey';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { useCampaignManagementTable } from './useCampaignManagementTable';
import { EyeIcon, PencilEditIcon } from '@global/icons';
import { CAMPAIGN_MANAGEMENT_COLUMNS } from '../../const/columns.const';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { CustomBadgeStatusCampaign } from '../CustomBadgeStatusCampaign/CustomBadgeStatusCampaign';
import { ModalDetailsCampaignManagement } from '../ModalDetailsCampaignManagement/ModalDetailsCampaignManagement';
import { ModalEditCampaign } from '../ModalEditCampaign/ModalEditCampaign';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { ConfirmationModal } from '@ui/Atoms/ConfirmationModal/ConfirmationModal';

const SENDABLE_STATES = ['BORRADOR', 'PENDIENTE'];
const SENT_STATES     = ['ENVIADO', 'ENVIANDO'];

export const CampaignManagementTable = () => {
	const {
		parentRef,
		virtualizer,
		dataTable,
		isFetching,
		totalPages,
		totalElements,
		page,
		setPage,
		pageSize,
		setPageSize,
		modalDetailsMethods,
		selectedCampaign,
		handleOpenDetails,
		editModal,
		campaignToEdit,
		handleOpenEdit,
		update,
		isUpdating,
		sendModal,
		campaignToSend,
		handleOpenSend,
		send,
		isSending,
	} = useCampaignManagementTable();

	useEscapeKey(sendModal.open, sendModal.closeModal);

	return (
		<Box>
			{selectedCampaign && (
				<ModalDetailsCampaignManagement
					onClose={modalDetailsMethods.closeModal}
					open={modalDetailsMethods.open}
					campaign={selectedCampaign}
				/>
			)}

			{campaignToEdit && (
				<ModalEditCampaign
					open={editModal.open}
					onClose={editModal.closeModal}
					campaign={campaignToEdit}
					isPending={isUpdating}
					onConfirm={(body) => update({ id: campaignToEdit.id, body })}
				/>
			)}

			{campaignToSend && (
				<CustomModal open={sendModal.open} onClose={sendModal.closeModal}>
					<ConfirmationModal
						handlePrevStep={sendModal.closeModal}
						handleNextStep={() => send(campaignToSend.id)}
						message={
							`¿Estás seguro de enviar la campaña "${campaignToSend.nombre}" ` +
							`a ${campaignToSend.totalClientes ?? 0} destinatario(s) por WhatsApp?`
						}
					/>
					{isSending && (
						<div className='flex justify-center mt-3'>
							<CircularProgress size={24} />
						</div>
					)}
				</CustomModal>
			)}

			<CustomTableContainer
				parentRef={parentRef}
				data={virtualizer.getVirtualItems()}>
				<CustomTableHead>
					<TableRow style={{ display: 'flex', width: '100%' }}>
						{CAMPAIGN_MANAGEMENT_COLUMNS.map((column) => (
							<CustomTableCell
								key={column.key}
								align='center'
								sx={{ flex: `0 1 ${column.width}` }}>
								{column.label}
							</CustomTableCell>
						))}
					</TableRow>
				</CustomTableHead>
				<CustomTableBody virtualizer={virtualizer}>
					{virtualizer.getVirtualItems().map((virtualRow) => {
						const row = dataTable[virtualRow.index];
						const cols = CAMPAIGN_MANAGEMENT_COLUMNS;
						const canSend = SENDABLE_STATES.includes(row.estado);
						const isSent  = SENT_STATES.includes(row.estado);
						return (
							<TableRow
								data-index={virtualRow.index}
								key={virtualRow.index}
								ref={virtualizer.measureElement}
								style={{
									transform: `translateY(${virtualRow.start}px)`,
									position: 'absolute',
									width: '100%',
									display: 'flex',
									backgroundColor: '#FFFFFF',
								}}>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[0].width}` }}>
									{row.id}
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[1].width}` }}>
									{row.nombre}
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[2].width}` }}>
									{row.asunto ?? '—'}
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[3].width}` }}>
									{row.totalClientes ?? 0}
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[4].width}` }}>
									{row.actualizadoPor ?? row.creadoPor}
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[5].width}` }}>
									{row.fechaEnvio
										? (() => {
											const [d, t] = row.fechaEnvio.split('T');
											const [y, m, day] = d.split('-');
											return `${day}/${m}/${y} ${t?.slice(0, 5)}`;
										})()
										: '—'}
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[6].width}` }}>
									<div className='flex items-center justify-center'>
										<CustomBadgeStatusCampaign status={row.estado} />
									</div>
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${cols[7].width}` }}>
									<div className='flex items-center justify-center gap-3'>
										<EyeIcon
											className='cursor-pointer'
											onClick={() => handleOpenDetails(row)}
										/>
										{!isSent && (
											<PencilEditIcon
												className='cursor-pointer'
												onClick={() => handleOpenEdit(row)}
											/>
										)}
									</div>
								</CustomTableCell>
							</TableRow>
						);
					})}
				</CustomTableBody>
			</CustomTableContainer>

			<div className='mt-[25px] mb-3 flex justify-between'>
				<TotalElementSelect
					totalElement={totalElements}
					setUrlParams={({ size: s }) => setPageSize(s as number)}
					size={pageSize}
				/>
				<PaginationTable
					totalPages={totalPages}
					setUrlParams={({ page: p }) => setPage((p as number) - 1)}
					pageParams={page + 1}
				/>
			</div>
		</Box>
	);
};
