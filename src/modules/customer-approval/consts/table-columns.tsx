import { FilterSearchIcon } from "@global/icons";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { ICustodyLetter } from "modules/values/interfaces/response/custody-letter.interface";

interface IFilterColumn {
  data: ICustodyLetter[];
  toggleSelectAllRows: (custodies: ICustodyLetter[]) => void;
  checkedValue: boolean;
  openModal: VoidFunction;
}

export const TABLE_COLUMNS_SPECIAL_APPROVAL = [
  // {
  //   key: "filter",
  //   width: "120px",
  //   content: ({
  //     toggleSelectAllRows,
  //     checkedValue,
  //     openModal,
  //     data,
  //   }: IFilterColumn) => (
  //     <div className="flex items-center gap-x-[10px] justify-center">
  //       <CustomCheckbox
  //         onChange={() => toggleSelectAllRows(data)}
  //         checked={checkedValue}
  //       />
  //       <button onClick={openModal}>
  //         <FilterSearchIcon />
  //       </button>
  //     </div>
  //   ),
  // },
  {
    key: "codcustomer",
    label: "Cod. Cliente",
    width: "120px",
  },
  {
    key: "tipodoc",
    label: "Tipo de Documento",
    width: "120px",
  },
  {
    key: "nrodoc",
    label: "Número de documento",
    width: "150px",
  },
  {
    key: "Nombres",
    label: "Nombres",
    width: "158px",
  },
  {
    key: "company",
    label: "Empresa",
    width: "150px",
  },
  {
    key: "regimen",
    label: "Régimen",
    width: "140px",
  },
  {
    key: "state",
    label: "Estado",
    width: "140px",
  },
  {
    key: "actions",
    label: "Acciones",
    width: "140px",
  }
];
