import { EyeIcon, PencilEditIcon, TrashIcon } from "@global/icons";
import { IRowVirtualizer } from "@global/interface/row-virtualization.interface";
import { TableRow } from "@mui/material";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { ITransaction } from "modules/asset-management/modules/transaction-maintenance/interface/transaction-interface";
import { useTransaction } from "modules/asset-management/modules/transaction-maintenance/provider/TransactionProvider";

interface RowTransactionProps extends IRowVirtualizer {
  transaction: ITransaction;
}

export const RowTransaction = ({
  transaction,
  virtualRow,
  virtualizer,
}: RowTransactionProps) => {
  const { openModalTransaction, setTransaction, openModalDetailTransaction, openModalDeleteTransaction } =
    useTransaction();

  const handleOpenModal = () => {
    setTransaction(transaction);
    openModalTransaction();
  };

  const handleOpenDetailModal = () => {
    setTransaction(transaction);
    openModalDetailTransaction();
  };

  const handleOpenDeleteModal = () => {
    setTransaction(transaction);
    openModalDeleteTransaction();
  };

  return (
    // <>
      <TableRow
        data-index={virtualRow.index}
        style={{
          transform: `translateY(${virtualRow.start}px)`,
          position: "absolute",
          width: "100%",
          backgroundColor: "white",
        }}
        ref={virtualizer.measureElement}
      >
        <CustomTableCell width="400px" align="center">
          {transaction.status}
        </CustomTableCell>
        <CustomTableCell width="400px" align="center">
          {transaction.titleAccount}
        </CustomTableCell>
        <CustomTableCell width="400px" align="center">
          {transaction.accountingAccount}
        </CustomTableCell>
        <CustomTableCell width="400px" align="center">
          <div className="flex justify-center items-center gap-x-2">
            <button onClick={handleOpenDetailModal} type="button">
              <EyeIcon sx={{ fontSize: "24px", color: "#0E1640" }} />
            </button>
            <button type="button" onClick={handleOpenModal}>
              <PencilEditIcon />
            </button>
            <button 
              type="button"
              onClick={handleOpenDeleteModal}
            >
              <TrashIcon />
            </button>
          </div>
        </CustomTableCell>
      </TableRow>
    // </>
  );
};
