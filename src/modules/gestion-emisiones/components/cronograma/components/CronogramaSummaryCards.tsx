import { Card, Typography, Grid } from "@mui/material";

interface Props {
  moneda: string;
  cantidadValores: number;
  fechaInicio: string;
  fechaFin: string;
}

export const CronogramaSummaryCards = ({
  moneda,
  cantidadValores,
  fechaInicio,
  fechaFin,
}: Props) => {
  const cards = [
    { label: "TIPO DE MONEDA", value: moneda },
    { label: "CANTIDAD TOTAL DE VALORES", value: cantidadValores },
    { label: "FECHA INICIO", value: fechaInicio },
    { label: "FECHA FIN", value: fechaFin },
  ];

  return (
    <Grid container spacing={3} sx={{ mb: "24px" }}>
      {cards.map((card, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Card
            sx={{
              p: "24px",
              borderRadius: "10px",
              boxShadow: "none",
              border: "1px solid #E4E7EC",
              height: "100%",
            }}
          >
            <Typography
              sx={{
                color: "#667085",
                fontSize: "12px",
                fontWeight: 600,
                mb: "8px",
                textTransform: "uppercase",
              }}
            >
              {card.label}
            </Typography>
            <Typography
              sx={{
                color: "#14205B",
                fontSize: "28px",
                fontWeight: 800,
              }}
            >
              {card.value}
            </Typography>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};
