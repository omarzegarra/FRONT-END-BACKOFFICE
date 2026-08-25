import { CheckedIcon } from "@global/icons";
import { Checkbox } from "@mui/material";

export const PersonalAccounOptions = () => {
	return (
		<div className='flex flex-col gap-2 w-full'>
			<div className='flex items-center'>
				<Checkbox checkedIcon={<CheckedIcon />} />
				<span>Individual</span>
			</div>
			<div className='flex items-center'>
				<Checkbox checkedIcon={<CheckedIcon />} />
				<span>Apoderado</span>
			</div>
		</div>
	);
};
