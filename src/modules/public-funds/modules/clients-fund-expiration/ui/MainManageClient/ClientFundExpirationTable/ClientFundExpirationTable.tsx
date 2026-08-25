import { Skeleton, TableRow } from "@mui/material";
import { useClientFundExpirationTable } from "./useClientFundExpirationTable";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { ClientFundExpirationRow } from "./ClientFundExpirationRow";
import { getHeaderColumnsClientFundExp, STATES_CLIENT_DECISION } from "../../../const";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { ModalContractDetail } from "../../ManageContracts/ModalContractDetail";
import { useClientFundExpContext } from "../../../provider/ClientFundExpProvider";

export const ClientFundExpirationTable = () => {

    const { profile, selectedClientsToMigrate, toggleSelectAllClientsToMigrate, resetSelectedClientsToMigrate } = useClientFundExpContext()
    const headerColumns = getHeaderColumnsClientFundExp(profile)

    const { isFetchingListClientFundExp,
        listClientFundExpiration,
        parentRef,
        mainViewPaginationParams,
        setMainViewPaginationParams,
        totalElements,
        totalPages,
        virtualizer,
        modalMethods,
        handleOpenPreConfirm,
        handleOnConfirm,
        modalContractDetailMethods,
        clientDecisionToView,
        handleOpenContractDetail
    } = useClientFundExpirationTable()

    const migratableClients = listClientFundExpiration.filter(
        (client) => client.status === STATES_CLIENT_DECISION.CONFIRMED.ID
    )

    return (
        <div className='space-y-5 mt-4'>

            {isFetchingListClientFundExp ? (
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
                            {headerColumns.map((col) => (
                                <CustomTableCell
                                    align='center'
                                    width={col.width}
                                    key={col.id}>
                                    {col.content
                                        ? col.content({
                                            data: migratableClients,
                                            toggleSelectAllRows: toggleSelectAllClientsToMigrate,
                                            checkedValue: migratableClients.length > 0 && selectedClientsToMigrate.length === migratableClients.length
                                        })
                                        : col.label
                                    }
                                </CustomTableCell>
                            ))}
                        </TableRow>
                    </CustomTableHead>

                    <CustomTableBody virtualizer={virtualizer}>
                        {virtualizer.getVirtualItems().map((virtualRow) => {
                            const clientFundExpiration = listClientFundExpiration[virtualRow.index];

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
                                        tableLayout: "fixed"
                                    }}
                                    className={`${selectedClientsToMigrate.includes(clientFundExpiration) 
                                            ? "bg-skyblue-150" 
                                            : "bg-white"
                                        }`}
                                >
                                
                                    <ClientFundExpirationRow
                                        key={virtualRow.index}
                                        clientFundExpConfig={clientFundExpiration}
                                        onOpenPreConfirm={handleOpenPreConfirm}
                                        onOpenContractDetail={handleOpenContractDetail}
                                    />
                                </TableRow>
                            );
                        })}
                    </CustomTableBody>
                </CustomTableContainer>
            )}

            {isFetchingListClientFundExp ? (
                <Skeleton
                    variant='rectangular'
                    width='100%'
                    height={50}
                />
            ) : (
                <div className=' flex justify-between'>
                    <TotalElementSelect
                        totalElement={totalElements}
                        setUrlParams={setMainViewPaginationParams}
                        size={mainViewPaginationParams.size}
                        lastOpntion={totalElements}
                    />
                    <PaginationTable
                        totalPages={totalPages}
                        setUrlParams={urlParams => {
                            setMainViewPaginationParams(urlParams)
                            resetSelectedClientsToMigrate()
                        }}
                        pageParams={mainViewPaginationParams.page}
                    />
                </div>
            )}

            <CustomModalConfirmation
                onClose={modalMethods.closeModal}
                open={modalMethods.open}
                onConfirm={handleOnConfirm}
                title='Pre Confirmar'
                content={'¿Está seguro que desea pre confirmar los cambios? Luego no podrás realizar más cambios.'}
                question=''
                labelPrimary='Pre confirmar'
            />

            <ModalContractDetail
                isOpen={modalContractDetailMethods.open}
                onClose={modalContractDetailMethods.closeModal}
                clientDecision={clientDecisionToView}
            />

        </div>
    )
}