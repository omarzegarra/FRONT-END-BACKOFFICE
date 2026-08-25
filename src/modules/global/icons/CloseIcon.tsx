import { SvgIcon, SvgIconProps } from "@mui/material";

interface CloseIconProps extends SvgIconProps {
    iconColor?: string;
    size?: number;
}

export const CloseIcon = ({
    iconColor = "#1f1f1f",
    size = 24,
    ...props
}: CloseIconProps) => {
    return (
        <SvgIcon
            viewBox="0 -960 960 960"
            style={{ width: size, height: size }}
            {...props}
        >
            <path
                d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"
                fill={iconColor}
            />
        </SvgIcon>
    );
};
