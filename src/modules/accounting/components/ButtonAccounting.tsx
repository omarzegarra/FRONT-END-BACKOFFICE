import { DownloadIcon } from '@global/icons/DownloadIcon';
import { cn } from '@global/utils/mergeClasses';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	label: string;
	className?: string;
}

export const ButtonAccounting = ({ label, className, ...props }: Props) => {
	return (
		<button
			className={cn('btn-blue-base p-4 text-sm w-full', className)}
			{...props}>
			{label}
			<span className='block lg:hidden'>
				<DownloadIcon />
			</span>
		</button>
	);
};
