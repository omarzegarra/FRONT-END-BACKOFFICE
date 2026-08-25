import { ArrowDownIcon } from '@global/icons';
import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Typography,
} from '@mui/material';
import { ParameterizationTooltip } from '../ParameterizationTooltip/ParameterizationTooltip';
import { PropsWithChildren } from 'react';

interface Props extends PropsWithChildren {
	percentage: number;
	weightPercentage?: number;
	title: string;
	hasWeight?: boolean;
	variant?: 'default' | 'primary';
}

export const ParameterizationAccordeon = ({
	percentage,
	title,
	weightPercentage,
	children,
	hasWeight = false,
	variant = 'default',
}: Props) => {
	return (
		<Accordion className='!shadow-none'>
			<AccordionSummary
				className={`flex items-center justify-between rounded-[10px] mt-3`}
				expandIcon={<ArrowDownIcon className='text-[34px]' />}
				sx={{
					flexDirection: 'row-reverse',
					backgroundColor: variant === 'default' ? '#E7F0FF' : '#e7e9eb',
				}}>
				{variant === 'default' ? (
					<div className='flex items-center justify-between w-full ml-2 gap-4'>
						<div className='flex items-center gap-4'>
							<h3 className='text-sm sm:text-base'>{title}</h3>
							{hasWeight && (
								<ParameterizationTooltip percentage={weightPercentage} />
							)}
						</div>

						<div className='flex items-center gap-4'>
							<Typography>Nota</Typography>
							<Typography>{percentage}%</Typography>
						</div>
					</div>
				) : (
					<div className='flex items-center justify-between w-full ml-2 gap-4'>
						<div className='flex items-center gap-4'>
							<h3 className='text-sm sm:text-base'>{title}</h3>
						</div>

						<div className='flex items-center gap-4'>
							<Typography>{weightPercentage}</Typography>
							<Typography>{percentage}%</Typography>
						</div>
					</div>
				)}
			</AccordionSummary>
			<AccordionDetails
				sx={{ padding: '0', marginTop: '1rem' }}
				className='space-y-4 pl-2 md:pl-4'>
				{children}
			</AccordionDetails>
		</Accordion>
	);
};
