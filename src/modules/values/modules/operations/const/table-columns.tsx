import { FilterSearchIcon } from "@global/icons";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { ICustodyLetter } from "modules/values/interfaces/response/custody-letter.interface";

interface IFilterColumn {
  data: ICustodyLetter[];
  toggleSelectAllRows: (custodies: ICustodyLetter[]) => void;
  checkedValue: boolean;
  openModal: VoidFunction;
}

export const TABLE_COLUMNS_OPERATIONS = [
  {
    key: "filter",
    width: "5%",
    content: ({
      toggleSelectAllRows,
      checkedValue,
      openModal,
      data,
    }: IFilterColumn) => (
      <div className="flex items-center gap-x-[10px] justify-center">
        <CustomCheckbox
          onChange={() => toggleSelectAllRows(data)}
          checked={checkedValue}
        />
        <button onClick={openModal}>
          <FilterSearchIcon />
        </button>
      </div>
    ),
  },
  {
    key: "cardNumber",
    label: "Nro. Carta",
    width: "6%",
  },
  {
    key: "date",
    label: "Fecha",
    width: "7%",
  },
  {
    key: "customer",
    label: "Cliente",
    width: "12%",
  },
  {
    key: "valueNumber",
    label: "Nro. Valor",
    width: "6%",
  },
  {
    key: "valueType",
    label: "Inversión",
    width: "8%",
  },
  {
    key: "type",
    label: "Tipo",
    width: "7%",
  },
  {
    key: "documentNumber",
    label: "Nro. Doc",
    width: "7%",
  },
  {
    key: "amount",
    label: "Importe",
    width: "8%",
  },
  {
    key: "obligated",
    label: "Obligado",
    width: "12%",
  },
  {
    key: "issueDate",
    label: "Fec.Emi",
    width: "8%",
  },
  {
    key: "dueDate",
    label: "Fec.Venc",
    width: "8%",
  },
  {
    key: "status",
    label: "Estado",
    width: "11%",
  },
];
