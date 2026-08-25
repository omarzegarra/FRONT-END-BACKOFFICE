"use client";

import { DocumentUploadEmptyIcon } from "@global/icons/DocumentUploadEmptyIcon";
import { Box, Card, CardContent, Typography, Button } from "@mui/material";

interface EmisionesEmptyStateProps  {
    onRegisterClick: () => void
}

export const EmisionesEmptyState = ({
    onRegisterClick
}) => {
    return (
        <Card
            sx={{
                borderRadius: "10px",
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
                border: "none",
                backgroundColor: "#FFFFFF",
                minHeight: "400px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <CardContent
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    gap: "16px",
                }}
            >
                <Box
                    sx={{
                        width: "64px",
                        height: "64px",
                        borderRadius: "12px",
                        backgroundColor: "#EBF3FF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: "8px",
                    }}
                >
                    <DocumentUploadEmptyIcon sx={{ fontSize: "32px", color: "#1164E7" }} />
                </Box>
                <Box>
                    <Typography
                        sx={{
                            color: "#14205B",
                            fontWeight: 700,
                            fontSize: "28px",
                            mb: "4px",
                        }}
                    >
                        Este patrimonio no tiene emisiones aún
                    </Typography>
                    <Typography
                        sx={{
                            color: "#667085",
                            fontSize: "16px",
                        }}
                    >
                        Registra la primera emisión
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    onClick={onRegisterClick}
                    sx={{
                        mt: "8px",
                        backgroundColor: "#1164E7",
                        borderRadius: "10px",
                        textTransform: "none",
                        fontSize: "16px",
                        fontWeight: 600,
                        px: "32px",
                        py: "12px",
                        "&:hover": {
                            backgroundColor: "#0D54C4",
                        },
                    }}
                >
                    Registrar primera emisión
                </Button>
            </CardContent>
        </Card>
    );
};
