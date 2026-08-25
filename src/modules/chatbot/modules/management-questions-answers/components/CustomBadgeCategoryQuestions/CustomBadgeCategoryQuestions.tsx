interface Props {
	status: string;
}

export const CustomBadgeCategoryQuestions = ({ status }: Props) => {
	const getStyle = (statusToCheck: string) => {
		switch (statusToCheck) {
			case 'Clientes':
				return 'bg-[#E8E9EF] text-[#0E1640]';
			case 'Comisión':
				return 'bg-[#E7F7EE] text-[#12AC59]';
			case 'Tipo de cambio':
				return 'bg-[#FDF6D8] text-[#CA8A04]';
			default:
				return 'bg-[#FDE6E6] text-[#EC0000]';
		}
	};

	return (
		<div
			className={`w-fit px-6 py-2 rounded-full gap-2 
					${getStyle(status)} text-sm font-medium`}>
			<span>{status}</span>
		</div>
	);
};
