interface Props {
	status: string;
}

export const BadgeStatusRow = ({ status }: Props) => {
	const getStyle = (statusToCheck: string) => {
		switch (statusToCheck) {
			case 'Recibido':
				return 'bg-[#FEFFD3] text-[#E3BE00]';
			case 'En curso':
				return 'bg-[#DBEAFE] text-[#1D4ED8] ';
			case 'Derivado':
				return 'bg-[#FDF6D8] text-[#CA8A04] ';
			case 'Atendido':
				return 'bg-[#E7F7EE] text-[#12AC59] ';
			default:
				return 'bg-[#F3F4F6] text-[#374151] ';
		}
	};

	return (
		<div
			className={`w-fit px-6 py-2 rounded-md gap-2 
					${getStyle(status)} text-sm font-medium`}>
			<span>{status}</span>
		</div>
	);
};
