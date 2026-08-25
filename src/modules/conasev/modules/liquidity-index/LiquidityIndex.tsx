'use client';
import { Box, Typography } from '@mui/material';
import { useLiquidityIndex } from './useLiquidityIndex';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { FormButton } from '@ui/Atoms/FormButton';
import { DownloadIcon } from '@global/icons/DownloadIcon';
import { BackButton } from '@ui/Atoms/BackButton/BackButton';

export const LiquidityIndex = () => {
	const {
		control,
		handleSubmit,
		onSubmit,
		isValid,
		isPendingLiquidityIndex,
		goBack,
	} = useLiquidityIndex();

	return (
		<Box
			sx={{
				padding: '33px 20px 20px 20px ',
				maxWidth: '360px',
				margin: 'auto',
				position: 'relative',
				marginTop: '40px',
			}}>
			<BackButton onClick={goBack} />
			<form onSubmit={handleSubmit(onSubmit)}>
				<Typography
					sx={{
						marginBottom: '20px',
						fontWeight: '700',
						fontSize: '28px',
						textAlign: 'center',
						color: 'blue.300',
					}}>
					Índice de Liquidez
				</Typography>
				<CustomDatePicker
					name='fileDate'
					label='Fecha de Archivo:'
					width='100%'
					control={control}
				/>
				<Box sx={{ paddingTop: '40px' }}>
					<FormButton
						label='Transferir'
						icon={<DownloadIcon />}
						disabled={!isValid || isPendingLiquidityIndex}
					/>
				</Box>
			</form>
		</Box>
	);
};
