'use client';

import { Box, Button, Typography } from '@mui/material';
import { hideEmail } from '../../../auth/utils/hide-email';

interface IMessageOtpProps {
	nextStep: () => void;
	email: string;
	variant?: 'dark' | 'light';
	isPending?: boolean;
}

export const MessageOtp = ({
	nextStep,
	email = '',
	variant = 'dark',
	isPending = false,
}: IMessageOtpProps) => {
	return (
		<Box
			sx={{
				minWidth: {
					xs: '300px',
					lg: '401px',
					paddingLeft: { xs: '30px', lg: '0' },
					paddingRight: { xs: '30px', lg: '0' },
				},
			}}>
			<Typography
				variant='h2'
				sx={{
					fontSize: { xs: '16px', lg: '26px' },
					color: variant === 'dark' ? 'white' : '#14205B',
					fontWeight: '500',
					marginTop: '35px',
					marginBottom: { xs: '20px', lg: '50px' },
					textAlign: 'center',
					maxWidth: '401px',
				}}>
				A continuación recibirás el código de verificación a tu correo
				electrónico
			</Typography>
			<Box
				sx={{
					color: variant === 'dark' ? 'white' : '#14205B',
					maxWidth: '401px',
				}}>
				<Typography
					variant='h5'
					sx={{
						fontWeight: '500',
						textAlign: 'center',
						fontSize: { xs: '16px', lg: '20px' },
						marginTop: '18px',
						marginBottom: '18px',
					}}>
					Revisa tu casilla de correo electrónico
				</Typography>
				<Typography
					variant='h5'
					sx={{
						fontWeight: 'normal',
						textAlign: 'center',
						fontSize: { xs: '16px', lg: '18px' },
					}}>
					al {hideEmail(email)}
				</Typography>
			</Box>
			<Button
				sx={{
					width: '100%',
					minWidth: '300px',
					maxWidth: '380px',
					height: '58px',
					marginTop: '20px',
					marginX: 'auto',
					display: 'flex',
					borderRadius: '10px',
					fontSize: { xs: '16px', lg: '20px' },
					textTransform: 'capitalize',
					':disabled': {
						backgroundColor: '#B1D4FC',
						color: 'white',
					},
				}}
				variant={variant === 'dark' ? 'login' : 'buttonForm'}
				type='button'
				onClick={nextStep}
				disabled={isPending}>
				Enviar código
			</Button>
		</Box>
	);
};
