"use client";
import { CloseIcon } from "@global/icons/CloseIcon";
import { Dialog, DialogContent, Box, Typography, Button, IconButton } from "@mui/material";
import { WarningIcon } from "modules/global/icons";

interface Props {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export const RevisionApproveModal = ({ open, onClose, onConfirm }: Props) => {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: {
                    borderRadius: "16px",
                    p: "24px",
                    minWidth: "400px",
                    boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.1)",
                },
            }}
        >
            <Box sx={{ display: "flex", justifyContent: "flex-end", mb: "8px" }}>
                <IconButton onClick={onClose} sx={{ p: 0, color: "#14205B" }}>
                    <CloseIcon />
                </IconButton>
            </Box>
            <DialogContent
                sx={{ p: 0, display: "flex", flexDirection: "column", alignItems: "center" }}
            >
                <Box sx={{ mb: "24px", display: "flex", justifyContent: "center" }}>
                    <WarningIcon
                        fill="#F5B041"
                        style={{ fontSize: "64px", width: "64px", height: "64px" }}
                    />
                </Box>
                <Typography
                    sx={{ color: "#14205B", fontWeight: 700, fontSize: "24px", mb: "16px" }}
                >
                    Aprobar
                </Typography>
                <Typography
                    sx={{ color: "#667085", fontSize: "16px", mb: "32px", textAlign: "center" }}
                >
                    ¿Está seguro que desea aprobar el registro?
                </Typography>

                <Box sx={{ display: "flex", gap: "16px", width: "100%" }}>
                    <Button
                        variant="outlined"
                        onClick={onClose}
                        sx={{
                            flex: 1,
                            borderRadius: "8px",
                            height: "48px",
                            fontWeight: 600,
                            borderColor: "#1164E7",
                            color: "#1164E7",
                            textTransform: "none",
                            "&:hover": { borderColor: "#0D54C4", backgroundColor: "#F0F5FF" },
                        }}
                    >
                        Cancelar
                    </Button>
                    <Button
                        variant="contained"
                        onClick={onConfirm}
                        sx={{
                            flex: 1,
                            borderRadius: "8px",
                            height: "48px",
                            fontWeight: 600,
                            backgroundColor: "#1164E7",
                            color: "white",
                            textTransform: "none",
                            "&:hover": { backgroundColor: "#0D54C4" },
                        }}
                    >
                        Aprobar
                    </Button>
                </Box>
            </DialogContent>
        </Dialog>
    );
};