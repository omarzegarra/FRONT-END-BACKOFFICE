import { styled, Switch } from '@mui/material';

export const AntSwitch = styled(Switch)(() => ({
	padding: 8,
	'& .MuiSwitch-switchBase': {
		'&.Mui-checked': {
			'& + .MuiSwitch-track': {
				backgroundColor: '#E8E9EF',
				opacity: 1,
				border: '1px solid #1164E7',
			},
		},
		'&.Mui-disabled .MuiSwitch-thumb': {
			backgroundColor: '#33cf4d',
			border: '6px solid #fff',
		},
	},

	'& .MuiSwitch-track': {
		borderRadius: 22 / 2,
		'&::before, &::after': {
			content: '""',
			position: 'absolute',
			top: '50%',
			transform: 'translateY(-50%)',
			width: 16,
			height: 16,
		},
	},
	'& .MuiSwitch-thumb': {
		boxShadow: 'none',
		width: 15,
		height: 15,
		margin: 2,
	},
}));
