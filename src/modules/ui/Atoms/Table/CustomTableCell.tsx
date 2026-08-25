import { cn } from '@global/utils/mergeClasses';
import { TableCell, TableCellProps } from '@mui/material';

export const CustomTableCell: React.FC<TableCellProps> = ({
	children,
	sx,
	...rest
}) => {
	return (
		<TableCell
			{...rest}
			sx={{
				whiteSpace: 'normal',
				overflowWrap: 'break-word',
				padding: '16px',
				boxSizing: 'border-box',
				...sx,
			}}
			className={cn('2xl:flex-1', rest.className)}>
			{children}
		</TableCell>
	);
};
