'use client';

import { Box, Checkbox, Skeleton, SxProps, TableRow, Theme } from "@mui/material";
import { ReactNode } from "react";
import { CustomTableContainer } from "./CustomTableContainer";
import { CustomTableHead } from "./CustomTableHead";
import { CustomTableCell } from "./CustomTableCell";
import { CustomTableBody } from "./CustomTableBody";
import { TableStatus } from "./TableStatus";

export interface AdaptiveDataTableColumn<T> {
	key: string;
	label: ReactNode;
	align?: 'left' | 'center' | 'right';
	width?: number | string;
	minWidth?: number;
	headerSx?: SxProps<Theme>;
	cellSx?: SxProps<Theme> | ((row: T, index: number) => SxProps<Theme>);
	render: (row: T, index: number) => ReactNode;
}

interface AdaptiveDataTableSelection<T> {
	selectedRowKeys: string[];
	onToggleRow: (row: T, checked: boolean) => void;
	onToggleAll?: (checked: boolean) => void;
	canSelectRow?: (row: T, index: number) => boolean;
	selectAllLabel?: string;
	rowLabel?: (row: T, index: number) => string;
}

interface AdaptiveDataTableProps<T> {
	data: T[];
	columns: AdaptiveDataTableColumn<T>[];
	rowKey: (row: T, index: number) => string;
	loading?: boolean;
	emptyTitle: string;
	emptyDescription: string;
	classNameTable?: string;
	rowSx?: SxProps<Theme> | ((row: T, index: number) => SxProps<Theme>);
	footer?: ReactNode;
	maxHeight?: number | string;
	autoHeightThreshold?: number;
	stickyHeader?: boolean;
	selection?: AdaptiveDataTableSelection<T>;
}

type RowSxResolver<T> = (row: T, index: number) => SxProps<Theme>;

const isRowSxResolver = <T,>(
	value: SxProps<Theme> | RowSxResolver<T> | undefined
): value is RowSxResolver<T> => typeof value === 'function' && value.length >= 2;

export const AdaptiveDataTable = <T,>({
	data,
	columns,
	rowKey,
	loading = false,
	emptyTitle,
	emptyDescription,
	classNameTable,
	rowSx,
	footer,
	maxHeight,
	autoHeightThreshold,
	stickyHeader = true,
	selection,
}: AdaptiveDataTableProps<T>) => {
	if (loading && data.length === 0) {
		return <Skeleton variant='rectangular' height={420} className='rounded-[14px]' />;
	}

	if (!loading && data.length === 0) {
		return <TableStatus title={emptyTitle} description={emptyDescription} />;
	}

	const selectableRows = selection
		? data.filter((row, index) =>
			selection.canSelectRow ? selection.canSelectRow(row, index) : true
		)
		: [];
	const selectedCount = selection
		? selectableRows.filter((row, index) =>
			selection.selectedRowKeys.includes(
				rowKey(
					row,
					data.findIndex((item, itemIndex) => item === row || rowKey(item, itemIndex) === rowKey(row, index))
				)
			)
		).length
		: 0;
	const allRowsSelected =
		selection !== undefined &&
		selectableRows.length > 0 &&
		selectedCount === selectableRows.length;
	const partiallySelected =
		selection !== undefined &&
		selectedCount > 0 &&
		selectedCount < selectableRows.length;

	return (
		<Box>
			<CustomTableContainer
				data={data}
				classNameTable={classNameTable}
				// maxHeight={maxHeight}
				// autoHeightThreshold={autoHeightThreshold}
				// stickyHeader={stickyHeader}
			>
				<CustomTableHead>
					<TableRow>
						{selection && (
							<CustomTableCell
								align='center'
								sx={{
									width: 56,
									minWidth: 56,
									backgroundColor: '#EBF7FF',
									position: 'sticky',
									top: 0,
									zIndex: 3,
									borderBottom: '1px solid #CFE4F6',
								}}
							>
								<Checkbox
									size='small'
									checked={allRowsSelected}
									indeterminate={partiallySelected}
									onChange={(event) => selection.onToggleAll?.(event.target.checked)}
									inputProps={{
										'aria-label':
											selection.selectAllLabel ?? 'Seleccionar todas las filas',
									}}
									sx={{
										color: '#1164E7',
										'&.Mui-checked, &.MuiCheckbox-indeterminate': {
											color: '#1164E7',
										},
									}}
								/>
							</CustomTableCell>
						)}
						{columns.map((column) => (
							<CustomTableCell
								key={column.key}
								align={column.align ?? 'left'}
								sx={{
									minWidth: column.minWidth,
									width: column.width,
									color: '#244F85',
									fontSize: '13px',
									fontWeight: 500,
									textTransform: 'capitalize',
									letterSpacing: '0.02em',
									backgroundColor: '#EBF7FF',
									position: 'sticky',
									top: 0,
									zIndex: 2,
									borderBottom: '1px solid #CFE4F6',
									...(column.headerSx ?? {}),
								}}
							>
								{column.label}
							</CustomTableCell>
						))}
					</TableRow>
				</CustomTableHead>

				<CustomTableBody>
					{data.map((row, index) => (
						(() => {
							const currentRowKey = rowKey(row, index);
							const isSelectable = selection
								? selection.canSelectRow
									? selection.canSelectRow(row, index)
									: true
								: false;
							const isSelected =
								selection?.selectedRowKeys.includes(currentRowKey) ?? false;

							return (
								<TableRow
									key={currentRowKey}
									sx={{
										backgroundColor: '#FFFFFF',
										'&:nth-of-type(even)': {
											backgroundColor: '#F8FBFF',
										},
										...(isRowSxResolver(rowSx) ? rowSx(row, index) : rowSx ?? {}),
									}}
								>
									{selection && (
										<CustomTableCell
											align='center'
											sx={{
												width: 56,
												minWidth: 56,
												borderBottom: '1px solid #E4ECF7',
											}}
										>
											<Checkbox
												size='small'
												checked={isSelected}
												disabled={!isSelectable}
												onChange={(event) =>
													selection.onToggleRow(row, event.target.checked)
												}
												inputProps={{
													'aria-label':
														selection.rowLabel?.(row, index) ??
														`Seleccionar fila ${index + 1}`,
												}}
												sx={{
													color: '#1164E7',
													'&.Mui-checked': {
														color: '#1164E7',
													},
												}}
											/>
										</CustomTableCell>
									)}
									{columns.map((column) => (
										<CustomTableCell
											key={column.key}
											align={column.align ?? 'left'}
											sx={{
												minWidth: column.minWidth,
												width: column.width,
												fontSize: '14px',
												color: '#23314D',
												borderBottom: '1px solid #E4ECF7',
												...(isRowSxResolver(column.cellSx)
													? column.cellSx(row, index)
													: column.cellSx ?? {}),
											}}
										>
											{column.render(row, index)}
										</CustomTableCell>
									))}
								</TableRow>
							);
						})()
					))}
				</CustomTableBody>
			</CustomTableContainer>

			{footer}
		</Box>
	);
};