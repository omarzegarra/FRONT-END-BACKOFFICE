"use client";
import { Box, CircularProgress, Typography } from "@mui/material";
import { RevisionDetailLayout } from "../components/RevisionDetailLayout";
import { useRevisionDetailPage } from "modules/gestion-emisiones/hooks/features/useRevisionDetailPage";

interface Props {
    patrimonioSlug: string;
    emisionId: string;
}

export const RevisionDetailContainer = ({ patrimonioSlug, emisionId }: Props) => {
    const { emisionData, isLoading, handleBack, handleAprobar, handleRechazar } =
        useRevisionDetailPage(patrimonioSlug, emisionId);

    if (isLoading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", pt: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!emisionData) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", pt: 10 }}>
                <Typography>No se encontró la emisión</Typography>
            </Box>
        );
    }

    return (
        <RevisionDetailLayout
            patrimonioSlug={patrimonioSlug}
            emisionData={emisionData}
            onBack={handleBack}
            onAprobar={handleAprobar}
            onRechazar={handleRechazar}
        />
    );
};