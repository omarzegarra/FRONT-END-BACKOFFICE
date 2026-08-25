'use client';

import { Box, Typography } from '@mui/material';
import { BackButton } from '@ui/Atoms/BackButton/BackButton';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { FormButton } from '@ui/Atoms/FormButton';
import { DownloadIcon } from 'modules/global/icons/DownloadIcon';
import { useSMVFMForm } from './useSMVFMForm';

export const SMVFMForm = () => {
    const { control, handleSubmit, onSubmit, isValid, isPending, goBack } =
        useSMVFMForm();

    return (
        <Box
            sx={{
                padding: '33px 20px 20px 20px ',
                maxWidth: '360px',
                margin: 'auto',
                position: 'relative',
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
                    SMV - Ope. Fondos Mutuos
                </Typography>
                <CustomDatePicker
                    name='fileDate'
                    label='Fecha de Archivo:'
                    width='100%'
                    control={control}
                    maxDate={new Date()}
                />
                <Box sx={{ paddingTop: '40px' }}>
                    <FormButton
                        label='Procesar'
                        icon={<DownloadIcon />}
                        disabled={!isValid || isPending}
                    />
                </Box>
            </form>
        </Box>
    );
};
