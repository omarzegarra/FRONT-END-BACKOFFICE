interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	label: string;
	icon: React.ReactNode;
}

export const ButtonFilterBoxPatrimony = ({ icon, label, ...props }: Props) => {
	return (
		<button
			{...props}>
			{icon}
			<span className='block md:hidden lg:block'>{label}</span>
		</button>
	);
};
