import { Skeleton, TableRow } from "@mui/material";
import { useFundExpirationTable } from "./useFundExpirationTable"
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { HEADER_COLUMNS_FUNDEXPIRATION } from "modules/public-funds/const";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { FundExpirationRow } from "./FundExpirationRow";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { ModalFormFundExpMain } from "../../FormFundMainExpiration/ModalFormFundExpMain";

export const FundExpirationTable = () => {

    const { isFetchingListFundExpConfig,
        listFundExpirationConfig,
        parentRef,
        urlSearchPagParams,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        virtualizer,
        modalFormFundExpMain,
        fundExpMainConfigRow
    } = useFundExpirationTable()


    return (
        <div className='space-y-5 mt-4'>

            {isFetchingListFundExpConfig ? (
                <Skeleton
                    variant='rectangular'
                    height={450}
                />
            ) : (
                <CustomTableContainer
                    parentRef={parentRef}
                    data={virtualizer.getVirtualItems()}>
                    <CustomTableHead>
                        <TableRow>
                            {HEADER_COLUMNS_FUNDEXPIRATION.map((col) => (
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
                            const fundExpConfig = listFundExpirationConfig[virtualRow.index];

                            return (
                                <TableRow
                                    data-index={virtualRow.index}
                                    key={virtualRow.index}
                                    ref={virtualizer.measureElement}
                                    style={{
                                        transform: `translateY(${virtualRow.start}px)`,
                                        position: 'absolute',
                                        width: '100%',
                                        display: "table",
                                        tableLayout: "fixed",
                                        backgroundColor: '#FFF',
                                    }}
                                >
                                    <FundExpirationRow
                                        key={virtualRow.index}
                                        fundExpConfig={fundExpConfig}
                                        openModalFundExpMainForm={modalFormFundExpMain.openModalCustom}
                                    />
                                </TableRow>
                            );
                        })}
                    </CustomTableBody>
                </CustomTableContainer>
            )}

            {isFetchingListFundExpConfig ? (
                <Skeleton
                    variant='rectangular'
                    width='100%'
                    height={50}
                />
            ) : (
                <div className=' flex justify-between'>
                    <TotalElementSelect
                        totalElement={totalElements}
                        setUrlParams={setUrlSearchPagParams}
                        size={urlSearchPagParams.size}
                        lastOpntion={totalElements}
                    />
                    <PaginationTable
                        totalPages={totalPages}
                        setUrlParams={setUrlSearchPagParams}
                        pageParams={urlSearchPagParams.page}
                    />
                </div>
            )}

            {modalFormFundExpMain.open &&
                <ModalFormFundExpMain 
                    isOpen = {modalFormFundExpMain.open}
                    onClose={modalFormFundExpMain.closeModal}
                    fundExpMainConfigDto={fundExpMainConfigRow}
                /> 
            }
            
        </div>
    )
}