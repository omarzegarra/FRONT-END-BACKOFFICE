import { Box } from "@mui/material";
import { useSetupFundContext } from "../../../provider/SetupFundProvider";
import { SETUP_TAB } from "../../../const/SetupFundConst";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import SetupGenConfigFilters from "../SetupGeneralConfig/SetupGenConfigFilters";
import SetupCommissionFilters from "../SetupCommissionsConfig/SetupCommissionFilters";
import SetupOtherConfigFilters from "../SetupOtherConfigs/SetupOtherConfigFilters";
import { SetupGenConfigTable } from "../SetupGeneralConfig/SetupGenConfigTable";
import { formatObjToOptionsSelect } from "modules/public-funds/modules/simulator/utils/formatUtils";


const SetupFundHeader = () => {

    const { setupTabValue, setSetupTabValue } = useSetupFundContext();

    return (

        <div className='bg-white rounded-[10px] w-full'>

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
                            onClick={() => { setSetupTabValue(value) }}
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

            <div hidden={setupTabValue !== SETUP_TAB.GENERAL_CONFIG.ID}>
                <SetupGenConfigFilters />
            </div>

            <div hidden={setupTabValue !== SETUP_TAB.COMMISSIONS.ID}>
                <SetupCommissionFilters />
            </div>

            <div hidden={setupTabValue !== SETUP_TAB.OTHER_CONFIGS.ID}>
                <SetupOtherConfigFilters />
            </div>

        </div>

    );
}

export default SetupFundHeader
