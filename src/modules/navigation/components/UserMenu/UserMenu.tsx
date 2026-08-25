import { Box, List, ListItem, ListItemText } from '@mui/material';
import {
	MobileIcon,
	ProfileUserOutlineIcon,
	SmsIcon,
} from '@global/icons';
import { ArrowRightIcon } from '@global/icons/ArrowRightIcon';
import { maskPhone } from '@global/utils/maskPhone';
import { useAuthStore } from '@global/store/auth/useAuthStore';

interface IUserMenuProps {
	isUserMenuOpen: boolean;
	onClose: () => void;
}

export const UserMenu = ({ isUserMenuOpen, onClose }: IUserMenuProps) => {
	const email = useAuthStore((state) => state.email);
	if (!isUserMenuOpen) return null;

	return (
		<Box
			sx={{
				display: { xs: 'none', lg: 'flex' },
				position: 'fixed',
				backgroundColor: '#E6EFF9',
				height: '100%',
				borderRadius: 1,
				boxShadow: 3,
				width: 400,
				right: 0,
				top: 68,
				p: 2,
			}}>
			<List sx={{ width: '100%' }}>
				<ListItem
					sx={{
						color: '#14205B',
						cursor: 'pointer',
						display: 'flex',
						fontSize: 13,
						gap: 2,
						'&:hover': {
							backgroundColor: 'white',
							borderRadius: 2,
						},
						'& .MuiTypography-root': { fontWeight: 500 },
					}}>
					<ProfileUserOutlineIcon />
					<ListItemText primary='Datos del perfil' />
					<ArrowRightIcon
						fill='14205B'
						sx={{ fontSize: 20 }}
					/>
				</ListItem>

				<ListItem
					sx={{
						display: 'flex',
						color: '#14205B',
						'& .MuiTypography-root': { fontWeight: 500 },
						fontSize: 13,
						gap: 2,
					}}>
					<MobileIcon />
					<ListItemText primary={maskPhone('+51 999999999', 8)} />
				</ListItem>

				<ListItem
					sx={{
						display: 'flex',
						color: '#14205B',
						'& .MuiTypography-root': { fontWeight: 500 },
						fontSize: 13,
						gap: 2,
					}}>
					<SmsIcon />
					<ListItemText primary={email} />
				</ListItem>
			</List>
		</Box>
	);
};
