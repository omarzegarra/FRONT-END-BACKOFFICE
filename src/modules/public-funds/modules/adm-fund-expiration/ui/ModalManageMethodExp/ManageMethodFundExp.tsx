import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useMngMethodFundExp } from "./useMngMethodFundExp";
import { Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { HEADER_COLUMNS_METHODS_FUNDEXPIRATION } from "modules/public-funds/const";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { MethodFundExpRow } from "./MethodFundExpRow";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { IFundExpConfigDto } from "../../interfaces/fund-expiration.interface";

interface IModalManageMethod {
    isOpen: boolean;
    onClose: () => void;
    fundExpConfig: IFundExpConfigDto;
}

export const ManageMethodFundExp = ({
    isOpen,
    onClose,
    fundExpConfig
}: IModalManageMethod) => {

    const {
        parentRef,
        virtualizer,
        isFetchingListMethodsFundExp,
        listMethodsFundExp,
        setUrlPagParamsMethods,
        totalElements,
        totalPages,
        urlPagParamsMethods,
        colocAgents,
        isFetchingColocAgents
    } = useMngMethodFundExp(Number(fundExpConfig.fondoConfigId));
                
    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width='1200px'
        >
            <div
                className='px-4 py-4'>

                <div className="flex items-center">
                    <h3 className="font-bold text-[20px] text-blue-400 lg:text-[32px]">
                        Configuración Formas
                    </h3>
                </div>
                <div className="flex items-center mb-[20px]">
                    <h1 className="font-normal text-[10px] text-blue-400 lg:text-[20px]">
                        {fundExpConfig.nomFondo}
                    </h1>
                </div>

                <div className='space-y-5 mt-4'>
                    {isFetchingListMethodsFundExp ? (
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
                                    {HEADER_COLUMNS_METHODS_FUNDEXPIRATION.map((col) => (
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
                                    const methodFundExpConfig = listMethodsFundExp[virtualRow.index];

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
                                            <MethodFundExpRow
                                                key={virtualRow.index}
                                                methodfundExpConfig={methodFundExpConfig}
                                                colocAgents = {colocAgents}
                                                isFetchingColocAgents = {isFetchingColocAgents}
                                                fundExpConfig = {fundExpConfig}
                                            />
                                        </TableRow>
                                    );
                                })}
                            </CustomTableBody>
                        </CustomTableContainer>
                    )}

                    {isFetchingListMethodsFundExp ? (
                        <Skeleton
                            variant='rectangular'
                            width='100%'
                            height={50}
                        />
                    ) : (
                        <div className=' flex justify-between'>
                            <TotalElementSelect
                                totalElement={totalElements}
                                setUrlParams={setUrlPagParamsMethods}
                                size={urlPagParamsMethods.size}
                                lastOpntion={totalElements}
                            />
                            <PaginationTable
                                totalPages={totalPages}
                                setUrlParams={setUrlPagParamsMethods}
                                pageParams={urlPagParamsMethods.page}
                            />
                        </div>
                    )}
                </div>
            </div>

        </CustomModal>
    )
}