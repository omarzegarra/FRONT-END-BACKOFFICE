import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { useConciliationForm } from "./useConciliationForm";
import { Box, Tooltip, Typography } from "@mui/material";
import { InfoCircleIcon } from "@global/icons";
import { useConcilConfigContext } from "modules/conciliations-saf/configuration/provider/ConcilConfigProvider";
import { CustomDatePickerDisableDates } from "@ui/Atoms/CustomDatePicker/CustomDatePickerDisableDates";

const ConciliationForm = () => {
    const { openModalRulesInfo } = useConcilConfigContext();
    const {
        control,
        isFetchingFechaPrevValida,
        handleSubmit,
        errors,
        shouldDisableDate,
        isValid,
        isPendingSaveConfig
    } = useConciliationForm();

    return (
        <Box
            sx={{
                padding: "33px 20px 20px 20px ",
                maxWidth: "600px",
                margin: "auto",
                position: "relative",
                marginTop: "40px",
            }}
        >
            <Typography
                sx={{
                    marginBottom: "30px",
                    fontWeight: "700",
                    fontSize: "28px",
                    textAlign: "center",
                    color: "blue.300",
                }}
            >
                Registro de Fechas de conciliación
                <button type="button" className="ml-6" onClick={openModalRulesInfo}>
                    <Tooltip title="Información" placement="top" arrow>
                        <span>
                            <InfoCircleIcon />
                        </span>
                    </Tooltip>
                </button>
            </Typography>

            <form
                onSubmit={handleSubmit}
                className='px-[15px] py-4 lg:px-[26px]'
            >

                <div className='space-y-8 max-w-full m-auto'>

                    <CustomDatePickerDisableDates
                        disableWeekends
                        name='conciliationDate'
                        label='Fecha de Conciliación'
                        control={control}
                        width='100%'
                        floatingLabelText={false}
                        hasValidation
                        shouldDisableDate={shouldDisableDate}
                        errorMessage={errors.conciliationDate?.message}
                    />
                    <CustomDatePicker
                        name='cavaliDataDate'
                        label='Fecha hábil anterior'
                        control={control}
                        width='100%'
                        floatingLabelText={false}
                        hasValidation
                        errorMessage={errors.cavaliDataDate?.message}
                        isLoading={isFetchingFechaPrevValida}
                        disabled
                    />
                    <CustomButton
                        variant='primary'
                        type='submit'
                        className="w-full self-end h-[50px]"
                        disabled={!isValid || isPendingSaveConfig}
                    >
                        Guardar fechas
                    </CustomButton>

                </div>

            </form>
        </Box>
    )
}

export default ConciliationForm