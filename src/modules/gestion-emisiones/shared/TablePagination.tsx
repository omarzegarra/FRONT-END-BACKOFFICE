import { Box, Typography, IconButton } from "@mui/material";
import { ArrowRightIcon } from "@global/icons";

interface TablePaginationProps {
  total: number;
  fila: number;
  pagina: number;
  onPageChange: (page: number) => void;
  onRowsChange: (rows: number) => void;
  rowOptions?: number[];
}

export const TablePagination = ({
  total,
  fila,
  pagina,
  onPageChange,
  onRowsChange,
  rowOptions = [8, 10, 20],
}: TablePaginationProps) => {
  const totalPages = Math.ceil(total / fila);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        px: "10px",
        mt: "16px",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <Typography
          sx={{ color: "#1A3382", fontSize: "14px", fontWeight: 500 }}
        >
          Mostrar
        </Typography>
        <select
          value={fila}
          onChange={(e) => onRowsChange(Number(e.target.value))}
          style={{
            height: "36px",
            borderRadius: "8px",
            fontSize: "14px",
            color: "#1A3382",
            fontWeight: 500,
            backgroundColor: "white",
            border: "1px solid #E4E7EC",
            padding: "0 10px",
            outline: "none",
            cursor: "pointer",
          }}
        >
          {rowOptions.map((opt) => (
            <option key={opt} value={opt}>
              {String(opt).padStart(2, "0")}
            </option>
          ))}
        </select>
        <Typography
          sx={{ color: "#1A3382", fontSize: "14px", fontWeight: 500 }}
        >
          de {total} entradas
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: "8px",
          backgroundColor: "white",
          padding: "8px",
          borderRadius: "10px",
        }}
      >
        <IconButton
          onClick={() => onPageChange(pagina - 1)}
          disabled={pagina === 1}
          sx={{
            borderRadius: "8px",
            width: "32px",
            height: "32px",
            backgroundColor: pagina === 1 ? "#F9FAFB" : "#F2F8FF",
            "&:hover": { backgroundColor: "#E4F0FF" },
            "&.Mui-disabled": { backgroundColor: "#F9FAFB", opacity: 0.5 },
          }}
        >
          <ArrowRightIcon
            fill={pagina === 1 ? "#98A2B3" : "#1164E7"}
            sx={{ fontSize: "14px", transform: "rotate(180deg)" }}
          />
        </IconButton>
        <IconButton
          onClick={() => onPageChange(pagina + 1)}
          disabled={pagina >= totalPages}
          sx={{
            borderRadius: "8px",
            width: "32px",
            height: "32px",
            backgroundColor: pagina >= totalPages ? "#F9FAFB" : "#F2F8FF",
            "&:hover": { backgroundColor: "#E4F0FF" },
            "&.Mui-disabled": { backgroundColor: "#F9FAFB", opacity: 0.5 },
          }}
        >
          <ArrowRightIcon
            fill={pagina >= totalPages ? "#98A2B3" : "#1164E7"}
            sx={{ fontSize: "14px" }}
          />
        </IconButton>
      </Box>
    </Box>
  );
};