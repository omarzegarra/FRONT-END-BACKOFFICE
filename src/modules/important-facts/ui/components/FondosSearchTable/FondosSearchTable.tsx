"use client";

import { Box, Checkbox } from "@mui/material";
import { IFondoItem } from "../../../interfaces/important-facts.interface";

interface FondosSearchTableProps {
  items: IFondoItem[];
  selectedRows: string[];
  allSelected: boolean;
  someSelected: boolean;
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  onToggleAll: () => void;
  onToggleOne: (code: string) => void;
  showOfertaColumn?: boolean;
}

export const FondosSearchTable = ({
  items,
  selectedRows,
  allSelected,
  someSelected,
  searchTerm,
  onSearchTermChange,
  onToggleAll,
  onToggleOne,
  showOfertaColumn = true,
}: FondosSearchTableProps) => {
  const gridTemplateColumns = showOfertaColumn ? "54px 120px 1fr 180px" : "54px 120px 1fr";

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
      <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "40px", width: "100%", height: "45px" }}>
        <Box sx={{ display: "flex", flexDirection: "column", width: "100%", gap: "4px" }}>
          <input
            type='text'
            value={searchTerm}
            onChange={(e) => onSearchTermChange(e.target.value)}
            placeholder='Buscar fondo'
            style={{
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              width: "100%",
              height: "45px",
              background: "#FFFFFF",
              border: "1px solid #777EA0",
              borderRadius: "6px",
              padding: "10px",
              fontWeight: 400,
              fontSize: "14px",
              lineHeight: "16px",
              letterSpacing: "-0.2px",
              color: "#14205B",
              outline: "none",
            }}
          />
        </Box>
      </Box>

      <Box
        sx={{
          border: "1px solid #E0E7ED",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
          <Box
          sx={{
            display: "grid",
            gridTemplateColumns,
            background: "#EBF7FF",
          }}
        >
          <Box
            sx={{
              p: "10px 16px",
              borderBottom: "1px solid #E7E8EB",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Checkbox
              checked={allSelected}
              indeterminate={someSelected}
              onChange={onToggleAll}
              sx={{ p: 0 }}
            />
          </Box>
          <Box sx={{ p: "10px 16px", borderBottom: "1px solid #E7E8EB", fontWeight: 500, color: "#0A3D8D" }}>
            Código
          </Box>
          <Box sx={{ p: "10px 16px", borderBottom: "1px solid #E7E8EB", fontWeight: 500, color: "#0A3D8D" }}>
            Descripción
          </Box>
          {showOfertaColumn && (
            <Box sx={{ p: "10px 16px", borderBottom: "1px solid #E7E8EB", fontWeight: 500, color: "#0A3D8D" }}>
              Oferta
            </Box>
          )}
        </Box>

        {items.length === 0 && (
          <Box sx={{ p: "16px", color: "#14205B" }}>Sin datos para mostrar</Box>
        )}

        {items.map((item, index) => (
          <Box
            key={`${item.codigo}-${index}`}
            sx={{ display: "grid", gridTemplateColumns }}
          >
            <Box
              sx={{
                p: "10px 16px",
                borderBottom: "1px solid #E7E8EB",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Checkbox
                checked={selectedRows.includes(item.codigo)}
                onChange={() => onToggleOne(item.codigo)}
                sx={{ p: 0 }}
              />
            </Box>
            <Box sx={{ p: "10px 16px", borderBottom: "1px solid #E7E8EB", color: "#14205B" }}>{item.codigo}</Box>
            <Box sx={{ p: "10px 16px", borderBottom: "1px solid #E7E8EB", color: "#14205B" }}>{item.descripcion}</Box>
            {showOfertaColumn && (
              <Box sx={{ p: "10px 16px", borderBottom: "1px solid #E7E8EB", color: "#14205B" }}>
                {item.adicional ?? "-"}
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
};
