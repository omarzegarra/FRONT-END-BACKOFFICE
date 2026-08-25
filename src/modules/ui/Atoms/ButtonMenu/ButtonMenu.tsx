import { ArrowSelectIcon } from "@global/icons";
import { cn } from "@global/utils/mergeClasses";
import { Menu, MenuItem } from "@mui/material";
import { useState } from "react";

export interface ButtonMenuOption<T extends string = string> {
    label: string;
    value: T;
}

interface ButtonMenuProps<T extends string = string> {
    label: string;
    options: ButtonMenuOption<T>[];
    className?: string;
    disabled?: boolean;
    onSelect: (value: T) => void;
}

export const ButtonMenu = <T extends string = string>({
    label,
    options,
    className,
    disabled = false,
    onSelect
}: ButtonMenuProps<T>) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleSelect = (value: T) => {
        onSelect(value);
        handleClose();
    };

    return (
        <>
            <button
                type="button"
                disabled={disabled}
                aria-haspopup="menu"
                aria-expanded={open}
                className={cn(
                    "h-12 min-w-[150px] overflow-hidden !p-0 btn-white-blue",
                    "justify-between gap-0",
                    className
                )}
                onClick={(event) => setAnchorEl(event.currentTarget)}
            >
                <span className="flex-1 truncate px-4 text-left">
                    {label}
                </span>

                <span
                    className={cn(
                        "flex h-full w-11 shrink-0 items-center justify-center border-l-2 border-[#1164E7] bg-[#F4F8FF] transition-transform",
                        open && "[&>svg]:rotate-180"
                    )}
                >
                    <ArrowSelectIcon className="fill-[#1164E7] transition-transform" />
                </span>
            </button>

            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                PaperProps={{
                    sx: {
                        width: anchorEl?.offsetWidth,
                        mt: "4px",
                        borderRadius: "10px",
                        border: "1px solid #D7E6FF",
                        boxShadow: "0 10px 24px rgba(17, 100, 231, 0.12)"
                    }
                }}
            >
                {options.map((option) => (
                    <MenuItem
                        key={option.value}
                        onClick={() => handleSelect(option.value)}
                        sx={{
                            minHeight: "44px",
                            fontSize: "14px",
                            color: "#0A3D8D"
                        }}
                    >
                        {option.label}
                    </MenuItem>
                ))}
            </Menu>
        </>
    );
};