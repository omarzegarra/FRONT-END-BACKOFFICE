import { CheckedIcon } from '@global/icons';
import { Checkbox } from '@mui/material';

export const JointAccountOptions = () => {
	return (
		<div className='flex flex-col gap-3 w-full'>
			<div className='flex items-center'>
				<Checkbox checkedIcon={<CheckedIcon />} />
				<span>Mancomunada Y</span>
			</div>
			<div className='flex items-center'>
				<Checkbox checkedIcon={<CheckedIcon />} />
				<span>Mancomunada Y/O</span>
			</div>
			<div className='flex items-center'>
				<Checkbox checkedIcon={<CheckedIcon />} />
				<span>Mancomunada con Apoderado</span>
			</div>
		</div>
	);
};
