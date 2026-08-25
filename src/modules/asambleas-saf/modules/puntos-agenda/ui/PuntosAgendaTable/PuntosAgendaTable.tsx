import { Skeleton, TableRow } from "@mui/material";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { useTablePuntosAgenda } from "./useTablePuntosAgenda";
import { TABLE_AGENDA_POINTS_COLUMNS } from "../../const";
import { RowPuntosAgenda } from "./RowPuntosAgenda";

export const PuntosAgendaTable = () => {
  const {
    dataTable,
    isFetchingDataTable,
    parentRef,
    virtualizer,
  } = useTablePuntosAgenda();

  return (
    <div className='space-y-5 w-[80%] mx-auto'>
      {(isFetchingDataTable) ? (
        <Skeleton
          variant='rectangular'
          height={450}
        />
      ) : (
        <CustomTableContainer
          classNameTable="overflow-hidden rounded-2xl"
          parentRef={parentRef}
          data={virtualizer.getVirtualItems()}>
          <CustomTableHead>
            <TableRow>
              {(TABLE_AGENDA_POINTS_COLUMNS)
                .map((col) => (
                  <CustomTableCell
                    align='center'
                    width={col.width}
                    key={col.id}>
                    {col.label}
                  </CustomTableCell>
                ))}
            </TableRow>
          </CustomTableHead>
          <CustomTableBody virtualizer={virtualizer}>
            {virtualizer.getVirtualItems().map((virtualRow) => {
              const agendaPoint = dataTable[virtualRow.index];

              return (
                <TableRow
                  data-index={virtualRow.index}
                  key={virtualRow.index}
                  ref={virtualizer.measureElement}
                  style={{
                    transform: `translateY(${virtualRow.start}px)`,
                    position: 'absolute',
                    width: '100%',
                    backgroundColor: '#FFF',
                    display: "table",
                    tableLayout: "fixed",
                  }}>
                  <RowPuntosAgenda
                    key={virtualRow.index}
                    agendaPoint={agendaPoint}
                  />
                </TableRow>
              );
            })}
          </CustomTableBody>
        </CustomTableContainer>
      )}
     
    </div>
  );
}
