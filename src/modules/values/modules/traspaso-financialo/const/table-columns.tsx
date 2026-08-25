import { FilterSearchIcon } from "@global/icons";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { IFacturaTraspaso } from "modules/values/interfaces/response/factura-traspaso.interface";

interface IFilterColumn {
  data: IFacturaTraspaso[];
  toggleSelectAllRows: (facturas: IFacturaTraspaso[]) => void;
  checkedValue: boolean;
}

export const TABLE_COLUMNS_TRASPASO_FINANCIALO = [
  {
    key: "filter",
    width: "4%",
    content: ({
      toggleSelectAllRows,
      checkedValue,
      data,
    }: IFilterColumn) => (
      <div className="flex items-center gap-x-[10px] justify-center">
        <CustomCheckbox
          onChange={() =>
            toggleSelectAllRows(
              data.filter(
                (factura) =>
                  !['RE', 'CU', 'EN_COLA', 'CO'].includes(
                    factura.estadoFacturaInterno ?? ''
                  )
              )
            )
          }
          checked={checkedValue}
        />
      </div>
    ),
  },
  {
    key: "serieNroComprobante",
    label: "Nro. Comprobante",
    width: "9%",
  },
  {
    key: "clienteNombre",
    label: "Cliente",
    width: "15%",
  },
  {
    key: "emisorNombre",
    label: "Emisor",
    width: "15%",
  },
  {
    key: "idIsin",
    label: "Id Isin",
    width: "10%",
  },
  {
    key: "fechaVencimiento",
    label: "Fec. Vencimiento",
    width: "8%",
  },
  {
    key: "moneda",
    label: "Moneda",
    width: "5%",
  },
  {
    key: "importeTotal",
    label: "Importe Total",
    width: "8%",
  },
  {
    key: "estadoFacturaInterno",
    label: "Estado Proceso",
    width: "6%",
  },
  {
    key: "invoiceStateDescription",
    label: "Observaciones",
    width: "18%",
  },
  {
    key: "idCarta",
    label: "Carta",
    width: "8%",
  },
  {
    key: "idValor",
    label: "Valor",
    width: "8%",
  }
];
