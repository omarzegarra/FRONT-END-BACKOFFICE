import { CircleCheckIcon, CoinsIcon, LockIcon, WarningIcon } from "@global/icons";
import { IconButton, Tooltip } from "@mui/material";

interface Props {
	status: 'INIT' | 'OK' | 'WARNING' | 'DISABLED';
	onClick: () => void;
}

export const ConciliationStatusButton = ({ status, onClick }: Props) => {
	// Colores según estado
	const config = {
		INIT: {
			color: '#FFFFFE',
			bg: '#FFFFFE',
			hover: '#FFFFFE',
			icon: <CoinsIcon fontSize='large' />,
			tooltip: 'Descargar reporte conciliado',
			action: onClick,
		},
		OK: {
			color: '#eafaf1',
			bg: '#eafaf1',
			hover: '#d4f5e1',
			icon: <CircleCheckIcon fontSize='large' />,
			tooltip: 'Descargar reporte conciliado',
			action: onClick,
		},
		WARNING: {
			color: '#fff6e0',
			bg: '#fff6e0',
			hover: '#ffe9b3',
			icon: <WarningIcon fontSize='large' />,
			tooltip: 'Ver reporte de advertencias',
			action: onClick,
		},
		DISABLED: {
			color: '#bdbdbd',
			bg: '#bdbdbd',
			hover: '#bdbdbd',
			icon: <LockIcon fontSize='large' />,
			tooltip: 'Conciliación no disponible',
			action: undefined,
		},
	} as const;

	const current = config[status];

	return (
		<Tooltip title={current.tooltip}>
			<span>
				<IconButton
					onClick={current.action}
					disabled={status === 'DISABLED'}
					sx={{
						color: current.color,
						backgroundColor: current.bg,
						borderRadius: '50%',
						padding: '6px',
						cursor: status === 'DISABLED' ? 'not-allowed' : 'pointer',
						'&:hover': {
							backgroundColor: current.hover,
						},
					}}>
					{current.icon}
				</IconButton>
			</span>
		</Tooltip>
	);
};