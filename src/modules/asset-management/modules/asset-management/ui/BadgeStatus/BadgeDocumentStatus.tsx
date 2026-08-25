import { Tooltip } from "@mui/material";
import { useBadgeDocumentStatus } from "./useBadgeDocumentStatus";

interface Props {
    expirationDate: string | null;
    label?: string; // "Tasación" o "Póliza"
    className?: string;
}

export const BadgeDocumentStatus = ({ expirationDate, label, className }: Props) => {
    const { status, style, formattedDate } = useBadgeDocumentStatus({ expirationDate });

    const tooltipContent = status === 'VACIO' 
        ? `Sin ${label?.toLowerCase() ?? 'documento'} registrada`
        : `${status === 'VIGENTE' ? 'Vence' : 'Venció'}: ${formattedDate}`;

    return (
        <Tooltip title={tooltipContent} arrow>
            <div
                className={`w-fit px-3 py-1 rounded-md text-xs font-medium cursor-default ${style} ${className ?? ''}`}
            >
                {status}
            </div>
        </Tooltip>
    );
};