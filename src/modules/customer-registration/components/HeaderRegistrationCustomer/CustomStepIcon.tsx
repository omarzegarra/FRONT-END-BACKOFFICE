import { CheckIcon } from "@global/icons";
import { StepIconProps } from "@mui/material/StepIcon";

export const CustomStepIcon = ({ active, completed, icon }: StepIconProps) => {
  return (
    <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
      {active && (
        <div
          style={{
            position: "absolute",
            inset: -6,
            borderRadius: "50%",
            border: "2.5px solid #0162DD",
            opacity: 0.25,
          }}
        />
      )}
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: `2px solid ${active || completed ? "#0162DD" : "#CBD5E1"}`,
          backgroundColor: active || completed ? "#0162DD" : "#FFFFFF",
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          fontWeight: 600,
        }}
      >
        {completed ? (
          <CheckIcon fontSize="small" color="inherit" />
        ) : active ? (
          <span style={{ color: "#FFFFFF" }}>{icon}</span>
        ) : (
          <span style={{ color: "#64748B" }}>{icon}</span>
        )}
      </div>
    </div>
  );
};
