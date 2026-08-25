import { WarningIcon } from '@global/icons';
import { cn } from '@global/utils/mergeClasses';

interface CustomAlertMessageProps {
	message: string;
	classNameContainer?: React.HTMLAttributes<HTMLDivElement>['className'];
}

export const CustomAlertMessage = ({ message, classNameContainer }: CustomAlertMessageProps) => {
	return (
		<div className={cn('w-full max-w-[622px] mx-auto bg-blue-200/10 p-4 rounded-lg text-[#14205B] border border-blue-200 inline-flex items-center gap-2 text-xs', classNameContainer)}>
			<WarningIcon fill='#1164E7' />

			<span>{message}</span>
		</div>
	);
};
