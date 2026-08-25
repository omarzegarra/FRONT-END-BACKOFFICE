import { Box } from "@mui/material";
import { personTypeOptions, tabScheduleOptions } from "../../../const";
import Link from "next/link";
import { SimulatorPreviewDetail } from "./SimulatorPreviewDetail";
import { Button } from "@global/theme/components";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { useState } from "react";
import { useSimulatorPreview } from "./useSimulatorPreview";
import { useSimulatorContext } from "../../../provider/SimulatorProvider";

const SimulatorPreviewHeader = () => {

    const {
        simulationView,
        setSimulationView,
    } = useSimulatorPreview();

    const { scheduleSimulation } = useSimulatorContext();

    return (

        <div className='w-[80%] mx-auto'>
            <h3 className="font-medium text-xl w-full text-blue-400 text-center">Resultado de Cálculo</h3>

            <Box
                sx={{
                    marginTop: 1,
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
                {tabScheduleOptions.length > 0 &&
                    tabScheduleOptions.map(({ label, value }) => (
                        <CustomButton
                            key={label}
                            style={{
                                flex: 1,
                                fontWeight: "normal",
                                fontSize: "10px",
                                justifyContent: "center",
                                minWidth: "177px",
                                textAlign: "center",
                                height: "50px",
                                position: "relative",
                                display: "flex",
                                alignItems: "center",
                                borderBottom: "0px solid transparent",
                                color: value === simulationView ? "#1164E7" : "#969292ff",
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
                                if (value !== simulationView) {
                                    e.currentTarget.style.color = "#969292ff";

                                    const span = e.currentTarget.querySelector("span");
                                    if (span) {
                                        span.style.width = "0%";
                                        span.style.left = "50%";
                                    }
                                }
                            }}
                            onClick={() => { setSimulationView(value) }}
                        >
                            {label}
                            <span
                                style={{
                                    content: '""',
                                    position: "absolute",
                                    left: value === simulationView ? "0%" : "50%",
                                    bottom: "0",
                                    width: value === simulationView ? "100%" : "0%",
                                    height: "2px",
                                    backgroundColor: "#1164E7",
                                    transition: "width 0.3s ease, left 0.3s ease",
                                }}
                            />
                        </CustomButton>
                    ))}
            </Box>

            {simulationView == "1"
                ? <SimulatorPreviewDetail scheduleSimulation={scheduleSimulation.listRetail[0]} />
                : <SimulatorPreviewDetail scheduleSimulation={scheduleSimulation.listRetail[1]} />
            }

        </div>

    );
}

export default SimulatorPreviewHeader
