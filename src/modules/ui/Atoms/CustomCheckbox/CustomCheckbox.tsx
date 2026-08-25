import { CheckedIcon, SquareCheckIcon } from '@global/icons'
import { Checkbox } from '@mui/material'
import { CheckedCheckbox } from 'modules/customer-registration/registration-card/company-type/form-terms-conditions/CheckedCheckbox';
import { UnCheckedCheckbox } from 'modules/customer-registration/registration-card/company-type/form-terms-conditions/UnCheckedCheckbox';

interface Props {
  checked?: boolean,
  rounded?: boolean,
  onChange?: () => void,
  disabled?: boolean;
  indeterminate?: boolean;
}

export const CustomCheckbox = ({ checked, onChange, rounded = false, disabled = false, indeterminate = false, }: Props) => {
	return (
		<Checkbox
			className='shrink-0 !p-0 !w-fit !h-fit'
			icon={!rounded ? <SquareCheckIcon /> : <UnCheckedCheckbox />}
			checkedIcon={!rounded ? <CheckedIcon /> : <CheckedCheckbox />}
			checked={checked}
			onChange={onChange}
			indeterminate={indeterminate}
			disabled={disabled}
			sx={{
				'&.Mui-disabled': {
					color: '#B0B0B0',
					'& svg': {
						opacity: 0.5,
					},
				},
			}}
		/>
	);
};