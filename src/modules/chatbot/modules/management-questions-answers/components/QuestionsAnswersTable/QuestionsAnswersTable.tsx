import { Box, Skeleton, TableRow } from '@mui/material';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { useQuestionsAnswersTable } from './useQuestionsAnswersTable';
import { MANAGEMENT_QUESTIONS_ANSWERS_COLUMNS } from '../../const/columns.const';
import { CustomSwitchStateQuestions } from '../CustomSwitchStateQuestions/CustomSwitchStateQuestions';
import { ModalActionsQuestions } from '../ModalActionsQuestions/ModalActionsQuestions';
import { EyeIcon, PencilEditIcon } from '@global/icons';
import { ModalDetailsQuestions } from '../ModalDetailsQuestions/ModalDetailsQuestions';
import { CustomSwitchFaqQuestions } from '../CustomSwitchFaqQuestions/CustomSwitchFaqQuestions';

type Props = {
	optionsCategories: { label: string; value: string }[];
};

export const QuestionsAnswersTable = ({ optionsCategories }: Props) => {
	const {
		parentRef,
		virtualizer,
		dataTable,
		isFetchingQuestions,
		setUrlParams,
		totalElements,
		totalPages,
		page,
		size,
		isOpenModal,
		onCloseModal,
		onOpenModal,
		isEditable,
	} = useQuestionsAnswersTable();

	return (
		<Box>

			{isOpenModal && (
				<>
					{!isEditable && (
						<ModalDetailsQuestions open={isOpenModal} onClose={onCloseModal} />
					)}
					
					{isEditable && (
						<ModalActionsQuestions open={isOpenModal} onClose={onCloseModal} />
					)}
				</>
			)}
			{isFetchingQuestions ? (
				<Skeleton
					variant='rectangular'
					height={400}
				/>
			) : (
			<CustomTableContainer parentRef={parentRef} data={virtualizer.getVirtualItems()}>
				<CustomTableHead>
					<TableRow>
						{MANAGEMENT_QUESTIONS_ANSWERS_COLUMNS.map((column, i) => (
							<CustomTableCell key={i} align='center' width='250px'>
								{column.label}
							</CustomTableCell>
						))}
					</TableRow>
				</CustomTableHead>
				<CustomTableBody virtualizer={virtualizer}>
					{virtualizer.getVirtualItems().map((virtualRow) => {
						const row = dataTable[virtualRow.index];
						return (
							<TableRow
								data-index={virtualRow.index}
								key={virtualRow.index}
								ref={virtualizer.measureElement}
								style={{
									transform: `translateY(${virtualRow.start}px)`,
									position: 'absolute',
									width: '100%',
									backgroundColor: '#FFFFFF',
								}}>
								<CustomTableCell
									width='270px'
									align='center'>
									{row.question}
								</CustomTableCell>
								<CustomTableCell
									width='270px'
									align='center'>
									{row.answer}
								</CustomTableCell>
								<CustomTableCell
									width='270px'
									align='center'>
									<CustomSwitchFaqQuestions status={row.isFrequent} id={row.id} />
								</CustomTableCell>
								<CustomTableCell
									width='270px'
									align='center'>
									{row.category.name}
								</CustomTableCell>
								<CustomTableCell
									width='270px'
									align='center'>
									{row.createdBy}
								</CustomTableCell>
								<CustomTableCell
									width='270px'
									align='center'>
									<CustomSwitchStateQuestions status={row.active} id={row.id} />
								</CustomTableCell>
								<CustomTableCell
									width='270px'
									align='center'>
									<div className='flex gap-4 items-center justify-center'>
										<EyeIcon
											className="cursor-pointer"
											onClick={() => onOpenModal({ data: row, editable: false })}
										/>

										<PencilEditIcon
											className="cursor-pointer"
											onClick={() => onOpenModal({ data: row, editable: true })}
										/>

									</div>
								</CustomTableCell>
							</TableRow>
						);
					})}
				</CustomTableBody>
			</CustomTableContainer>
)}
			<div className='mt-[25px] mb-3 flex justify-between'>
				<TotalElementSelect
					totalElement={totalElements}
					setUrlParams={setUrlParams}
					lastOpntion={totalElements}
					size={size}
				/>
				<PaginationTable
					totalPages={totalPages}
					setUrlParams={setUrlParams}
					pageParams={page}
				/>
			</div>
		</Box>
	);
};
