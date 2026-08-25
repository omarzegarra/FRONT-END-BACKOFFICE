import { Typography } from "@mui/material";

export const SearchField = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="relative h-fit pb-[15px]">
        <Typography component="label" variant="secondaryLabel">
            {label}
        </Typography>
        {children}
    </div>
);