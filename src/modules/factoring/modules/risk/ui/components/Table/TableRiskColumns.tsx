import { TableCell, TableHead, TableRow } from "@mui/material";
import { RISK_TABLE_COLUMNS } from "modules/factoring/const/columns.const";
import React from "react";

export const TableRiskColumns = () => {
  return (
    <TableHead sx={{ backgroundColor: "skyblue.600" }}>
      <TableRow>
        {RISK_TABLE_COLUMNS.map((item) => (
          <TableCell key={item.key} align="center">
            {item.label}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
};
