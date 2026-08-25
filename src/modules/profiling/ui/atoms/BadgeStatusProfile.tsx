interface Props {
	status: string;
}

export const BadgeStatusProfile = ({ status }: Props) => {
	const getStyle = (statusToCheck: string) => {
		switch (statusToCheck) {
			case 'PENDIENTE':
				return 'bg-[#FEFFD3] text-[#E3BE00]';
			case 'COMPLETADO':
				return 'bg-[#E7F7EE] text-[#12AC59]';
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
