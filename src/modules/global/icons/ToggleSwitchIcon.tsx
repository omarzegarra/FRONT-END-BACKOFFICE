import { SvgIcon, SvgIconProps } from "@mui/material";

interface ToggleSwitchIconProps extends SvgIconProps {
    active?: boolean;
    onToggle?: () => void;
}

export const ToggleSwitchIcon = ({ active = false, onToggle, ...props }: ToggleSwitchIconProps) => {
    return (
        <SvgIcon
            viewBox="0 0 44 24"
            {...props}
            onClick={(e) => {
                e.stopPropagation();
                onToggle?.();
            }}
            style={{ cursor: "pointer", width: 40, height: 18, ...props.style }}
        >
            <rect
                x="1"
                y="1"
                width="42"
                height="22"
                rx="11"
                fill={active ? "#1A3B6B" : "#E0E0E0"}
                stroke={active ? "#1A3B6B" : "#BDBDBD"}
                strokeWidth="1"
            />
            <circle
                cx={active ? "32" : "12"}
                cy="12"
                r="8"
                fill="white"
                stroke={active ? "#15325A" : "#BDBDBD"}
                strokeWidth="0.5"
            />
        </SvgIcon>
    );
};