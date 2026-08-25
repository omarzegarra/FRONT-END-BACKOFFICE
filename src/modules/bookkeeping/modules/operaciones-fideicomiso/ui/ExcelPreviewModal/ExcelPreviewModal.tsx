import { CloseIcon } from "@global/icons/CloseIcon";
import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material";

interface ExcelPreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    url: string | null;
}

export const ExcelPreviewModal = ({
    isOpen,
    onClose,
    url
}: ExcelPreviewModalProps) => {
    return (
        <Dialog open={isOpen} onClose={onClose} maxWidth="xl" fullWidth>
            <DialogTitle
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    py: 1.5,
                    px: 3,
                }}
            >
                Detalles del Beneficiario
                <IconButton onClick={onClose} size="small">
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent sx={{ p: 0, height: "80vh" }}>
                {url && (
                    <iframe
                        title="Documento Operación Fideicomiso"
                        src={url}
                        width="100%"
                        height="100%"
                        style={{ border: "none" }}
                    />
                )}
            </DialogContent>
        </Dialog>
    );
};