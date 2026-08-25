import { TableRow } from "@mui/material";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { ITimeline } from "modules/accounting/interfaces/response/timeline-table.interface";

interface ITableTimeLineProps {
  timeline: ITimeline[];
}

export const TableTimeLine = ({ timeline }: ITableTimeLineProps) => {
  return (
      <CustomTableContainer classNameTable="table-auto w-max min-w-full" data={timeline}>
        <CustomTableHead>
          <TableRow
            sx={{
              "& th": {
                whiteSpace: "nowrap",
              },
            }}
          >
            <CustomTableCell>Fecha Valoración</CustomTableCell>
            <CustomTableCell>Hora</CustomTableCell>
            <CustomTableCell>Nemónico</CustomTableCell>
            <CustomTableCell>ISIN</CustomTableCell>
            <CustomTableCell>Emisor</CustomTableCell>
            <CustomTableCell>Moneda</CustomTableCell>
            <CustomTableCell>Tipo de Tasa</CustomTableCell>
            <CustomTableCell>Tasa de Cupón</CustomTableCell>
            <CustomTableCell>Fecha de Vencimiento</CustomTableCell>
            <CustomTableCell>Clasificación de Riesgo</CustomTableCell>
            <CustomTableCell>Valor Nominal</CustomTableCell>
            <CustomTableCell>Precio Limpio %</CustomTableCell>
            <CustomTableCell>TIR</CustomTableCell>
            <CustomTableCell>Precio Sucio %</CustomTableCell>
            <CustomTableCell>Sobretasa</CustomTableCell>
            <CustomTableCell>Precio Limpio</CustomTableCell>
            <CustomTableCell>Precio Sucio</CustomTableCell>
            <CustomTableCell>IC</CustomTableCell>
            <CustomTableCell>Duración</CustomTableCell>
            <CustomTableCell>Detalle Moneda</CustomTableCell>
          </TableRow>
        </CustomTableHead>
        <CustomTableBody>
          {timeline.map((row) => (
            <TableRow
              key={`${row.isinCode}-${row.date}-${row.hour}`}
              sx={{
                "& td": {
                  whiteSpace: "nowrap",
                },
              }}
            >
              <CustomTableCell>{row.date}</CustomTableCell>
              <CustomTableCell>{row.hour}</CustomTableCell>
              <CustomTableCell>{row.mnemonic}</CustomTableCell>
              <CustomTableCell>{row.isinCode}</CustomTableCell>
              <CustomTableCell>{row.issuer}</CustomTableCell>
              <CustomTableCell>{row.currency}</CustomTableCell>
              <CustomTableCell>{row.rateType}</CustomTableCell>
              <CustomTableCell>{row.couponRate}</CustomTableCell>
              <CustomTableCell>{row.maturityDate}</CustomTableCell>
              <CustomTableCell>{row.riskRating}</CustomTableCell>
              <CustomTableCell>{row.nominalValue}</CustomTableCell>
              <CustomTableCell>{row.cleanPricePercent}</CustomTableCell>
              <CustomTableCell>{row.tirAnnual}</CustomTableCell>
              <CustomTableCell>{row.dirtyPrice}</CustomTableCell>
              <CustomTableCell>{row.surcharge}</CustomTableCell>
              <CustomTableCell>{row.cleanPrice}</CustomTableCell>
              <CustomTableCell>{row.ammount}</CustomTableCell>
              <CustomTableCell>{row.accruedInterest}</CustomTableCell>
              <CustomTableCell>{row.duration}</CustomTableCell>
              <CustomTableCell>{row.currencyDetail}</CustomTableCell>
            </TableRow>
          ))}
        </CustomTableBody>
      </CustomTableContainer>
  );
};
