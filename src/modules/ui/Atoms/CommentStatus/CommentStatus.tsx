import { UserOutlineIcon } from '@global/icons';

interface CommentProps {
	comment: string;
	manager: string;
	date: string;
	hours: string;
}

export const CommentStatus = ({
	comment,
	manager,
	date,
	hours,
}: CommentProps) => {
	return (
		<div className='bg-zinc-100 rounded-lg p-4 flex flex-col gap-4'>
			<p className='text-gray-600'>{comment}</p>
			<div className='text-zinc-500 flex justify-between'>
				<span className='text-sm font-medium'>
					{date} - {hours}
				</span>

				<span className='flex items-center gap-2 text-sm'>
					<div className='flex items-center gap-1'>
						<UserOutlineIcon className='size-5' />
						<b>Responsable:</b>
					</div>
					{manager}
				</span>
			</div>
		</div>
	);
};
