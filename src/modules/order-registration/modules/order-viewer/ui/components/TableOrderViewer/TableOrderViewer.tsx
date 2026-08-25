import { Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { COLUMNS_TABLE_ORDER_VIEWER } from "../../../const";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { RowOrderViewer } from "../RowOrderViewer";
import { OrderViewerTotalElementSelect } from "./OrderViewerTotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { ModalEditQuantity } from "../ModalEditQuantity/ModalEditQuantity";
import { OrdersFormat } from "../../../interfaces/get-order-viewer.interface";
import { useOrderViewer } from "../../../provider/OrderViewerProvide";

interface Props {
  isLoadingOrderViewer: boolean;
  orderViewerList: OrdersFormat[];
  setUrlParams: (data: Partial<{ page: number; size: number; showAll: boolean }>) => void;
  totalElementsOrderViewer: number;
  totalPagesOrderViewer: number;
  showAll: boolean;
  maxAllPageSize: number;
  urlParams: {
    page: number;
    size: number;
  };
}

export const TableOrderViewer = ({
  isLoadingOrderViewer,
  orderViewerList,
  setUrlParams,
  totalElementsOrderViewer,
  totalPagesOrderViewer,
  showAll,
  maxAllPageSize,
  urlParams,
}: Props) => {
  const { modalEditQuantity } = useOrderViewer();

  // Con "Todo" solo queda una pagina, salvo que el tope haya recortado el total.
  const hidePagination = showAll && totalPagesOrderViewer <= 1;

  return (
    <>
      {modalEditQuantity.open && (
        <ModalEditQuantity
          open={modalEditQuantity.open}
          onClose={modalEditQuantity.closeModal}
        />
      )}
      <div className="space-y-3">
        {isLoadingOrderViewer ? (
          <Skeleton variant="rectangular" height={400} />
        ) : (
          <CustomTableContainer data={orderViewerList}>
            <CustomTableHead>
              <TableRow>
                {COLUMNS_TABLE_ORDER_VIEWER.map((col) => (
                  <CustomTableCell align="center" width="200px" key={col.id}>
                    {col.label}
                  </CustomTableCell>
                ))}
              </TableRow>
            </CustomTableHead>
            <CustomTableBody>
              {orderViewerList.map((row, index) => (
                // Fondo tenue mientras la fila viene solo del WebSocket: se ve que la
                // orden ya entro y que sus columnas restantes siguen en camino.
                <TableRow
                  key={index}
                  className={row.isIncomplete ? 'bg-[#F3F7FF]' : undefined}
                >
                  <RowOrderViewer item={row} />
                </TableRow>
              ))}
            </CustomTableBody>
          </CustomTableContainer>
        )}
        <div className="flex justify-between">
          {isLoadingOrderViewer ? (
            <Skeleton variant="rectangular" width={250} height={50} />
          ) : (
            <OrderViewerTotalElementSelect
              totalElement={totalElementsOrderViewer}
              setUrlParams={setUrlParams}
              size={urlParams.size}
              showAll={showAll}
              maxAllPageSize={maxAllPageSize}
            />
          )}
          {isLoadingOrderViewer ? (
            <Skeleton variant="rectangular" height={50} width={250} />
          ) : (
            !hidePagination && (
              <PaginationTable
                totalPages={totalPagesOrderViewer}
                setUrlParams={setUrlParams}
                pageParams={urlParams.page}
              />
            )
          )}
        </div>
      </div>
    </>
  );
};
