import { CycleIcon } from '@global/icons/CycleIcon';
import { Box, Tooltip } from '@mui/material';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { SETUP_TAB } from 'modules/conciliations-saf/interm-file-process/const';
import { useArchivosIntermediacionActions } from 'modules/conciliations-saf/interm-file-process/hooks/useArchivosIntermediacionActions';
import { useArchivosIntContext } from 'modules/conciliations-saf/interm-file-process/provider/ArchivosIntermediacionProvider';
import { formatObjToOptionsSelect } from 'modules/conciliations-saf/interm-file-process/utils/formatUtils';
import { toast } from 'react-toastify';

export const ArchivosIntermediacionHeader = () => {
    const { setupTabValue, setSetupTabValue } = useArchivosIntContext();
    const { reload, reprocess } = useArchivosIntermediacionActions();
    return (

        <div className='bg-white rounded-[10px] w-full'>
            <div className='p-4 grid grid-cols-2 items-center lg:flex lg:justify-end xl:max-w-[80%] xl:ml-auto gap-x-4 gap-y-4 mt-8'>
                {/* <CustomButton
                    variant='primary'
                    sizes='sm'
                    type='button'
                    onClick={reload}
                    >
                    <SearchIcon className='text-base text-white' />
                    Consultar Carga
                </CustomButton> */}
                <CustomButton
                    variant='primary'
                    sizes='sm'
                    type='button'
                    onClick={reprocess}>
                    <CycleIcon iconColor={"#ffffff"} />
                    Reprocesar
                </CustomButton>
            </div>
            <Box
                sx={{
                    marginTop: 0,
                    backgroundColor: "white",
                    borderBottom: 2,
                    borderColor: "#d4cbcbff",
                    display: "flex",
                    justifyContent: "center",
                    height: "auto",
                    textAlign: "center",
                    marginBottom: { xs: "0", lg: "20px" },
                }}
            >
                {formatObjToOptionsSelect(SETUP_TAB).length > 0 &&
                    formatObjToOptionsSelect(SETUP_TAB).map(({ label, value }) => (
                        <CustomButton
                            key={label}
                            style={{
                                marginTop: 10,
                                flex: 1,
                                fontWeight: "normal",
                                justifyContent: "center",
                                minWidth: "177px",
                                textAlign: "center",
                                height: "50px",
                                position: "relative",
                                display: "flex",
                                alignItems: "center",
                                borderBottom: "0px solid transparent",
                                color: value === setupTabValue ? "#1164E7" : "#969292ff",
                                backgroundColor: "#FFFFFF"
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = "#1164E7";
                                const span = e.currentTarget.querySelector("span");
                                if (span) {
                                    span.style.width = "100%";
                                    span.style.left = "0";
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (value !== setupTabValue) {
                                    e.currentTarget.style.color = "#969292ff";

                                    const span = e.currentTarget.querySelector("span");
                                    if (span) {
                                        span.style.width = "0%";
                                        span.style.left = "50%";
                                    }
                                }
                            }}
                            onClick={() => { 
                                setSetupTabValue(value) 
                                if(value == SETUP_TAB.ERRORES.ID) {
                                    toast.error("No se encontraron ISIN o RUT en el sistema AS-400", {
                                        autoClose: 5000,
                                        draggable: true,
                                    })
                                }
                            }}
                        >
                            <p style={{ fontSize: "18px", fontWeight: "500" }}>{label}</p>
                            <span
                                style={{
                                    content: '""',
                                    position: "absolute",
                                    left: value === setupTabValue ? "0%" : "50%",
                                    bottom: "0",
                                    width: value === setupTabValue ? "100%" : "0%",
                                    height: "2px",
                                    backgroundColor: "#1164E7",
                                    transition: "width 0.3s ease, left 0.3s ease",
                                }}
                            />
                        </CustomButton>
                    ))}
            </Box>
        </div>
    )
}
