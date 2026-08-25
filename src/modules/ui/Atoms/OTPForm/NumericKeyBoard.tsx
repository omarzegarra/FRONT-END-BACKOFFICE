import { Box, Button, Typography } from '@mui/material';
import { BackspaceIcon } from '../../../global/icons';

interface Props {
	onNumberClick: (num: number) => void;
	resendPin: () => void;
	onBackspace: () => void;
	variant?: 'dark' | 'light';
}

export const NumericKeyBoard = ({
	onBackspace,
	onNumberClick,
	resendPin,
	variant = 'dark',
}: Props) => {
	return (
		<Box>
			<Box
				sx={{
					display: 'grid',
					gridTemplateColumns: 'repeat(3, 1fr)',
					rowGap: '20px',
					columnGap: '34px',
					width: '242px',
					marginX: 'auto',
				}}>
				{Array.from(Array(9).keys()).map((number) => (
					<Button
						key={number}
						sx={{
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
							backgroundColor: variant === 'dark' ? 'skyblue.300' : '#14205B',
							color: 'white',
							width: { xs: "48px", xl:"58px"},
							height: { xs: "48px", xl:"58px"},
							minWidth: "auto",
							// minWidth: '58px',
							// maxWidth: '58px',
							fontWeight: 'medium',
							fontSize: '26px',
							lineHeight: '32px',
							borderRadius: '100%',
							':hover': {
								backgroundColor: 'blue.300',
							},
						}}
						onClick={() => onNumberClick(number + 1)}>
						{number + 1}
					</Button>
				))}
				<Button
					sx={{
						width: { xs: "48px", xl:"58px"},
						height: { xs: "48px", xl:"58px"},
						minWidth: "auto",
						fontSize: '24px',
						borderRadius: 'full',
						cursor: 'auto',
						':hover': {
							backgroundColor: 'none',
						},
					}}
				/>
				<Button
					sx={{
						backgroundColor: variant === 'dark' ? 'skyblue.300' : '#14205B',
						color: 'white',
						width: { xs: "48px", xl:"58px"},
						height: { xs: "48px", xl:"58px"},
						minWidth: "auto",
						maxWidth: '58px',
						fontWeight: 'medium',
						fontSize: '26px',
						borderRadius: '100%',
						':hover': {
							backgroundColor: 'blue.300',
						},
					}}
					// isDisabled={isLoading}
					onClick={() => onNumberClick(0)}>
					0
				</Button>
				<Button
					sx={{
						width: { xs: "48px", xl:"58px"},
						height: { xs: "48px", xl:"58px"},
						minWidth: "auto",
						maxWidth: '58px',
						fontSize: '24px',
						borderRadius: 'full',
						':hover': {
							backgroundColor: 'none',
						},
					}}
					// isDisabled={isLoading}
					onClick={onBackspace}>
					<BackspaceIcon />
				</Button>
			</Box>
			<Box sx={{ textAlign: 'center', marginTop: '25px' }}>
				<button
					className={`text-center ${
						variant === 'dark' ? 'text-white' : 'text-[#14205B66]'
					} text-[16px] font-medium underline`}
					onClick={resendPin}>
					Reenviar código
				</button>
			</Box>
		</Box>
	);
};
