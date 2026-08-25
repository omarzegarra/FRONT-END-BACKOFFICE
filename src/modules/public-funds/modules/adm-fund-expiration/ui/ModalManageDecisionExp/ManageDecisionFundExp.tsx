import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useMngDecisionFundExp } from "./useMngDecisionFundExp";
import { Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { DECISION_MODALS, HEADER_COLUMNS_DECISIONS_FUNDEXPIRATION } from "modules/public-funds/const";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { IFundExpConfigDto } from "../../interfaces/fund-expiration.interface";
import SearchFileIcon from "@global/icons/SearchFileIcon";
import { DecisionModalsManager } from "./DecisionModalManager";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { ModalAdditionalConfigFundExp } from "../ModalAdditionalConfig/ModalAdditionalConfigFundExp";

interface IModalManageDecision {
    isOpen: boolean;
    onClose: () => void;
    fundExpConfig: IFundExpConfigDto;
}

export const ManageDecisionFundExp = ({
    isOpen,
    onClose,
    fundExpConfig
}: IModalManageDecision) => {

    const {
        parentRef,
        virtualizer,
        isFetchingListDecisionFundExp,
        listDecisionFundExp,
        setUrlPagParamsDecisions,
        totalElements,
        totalPages,
        urlPagParamsDecisions,
        handleOpenDecisionConfig,
        additionalConfigModal
    } = useMngDecisionFundExp(Number(fundExpConfig.fondoConfigId));

    return (
        <>
            <CustomModal
                onClose={onClose}
                open={isOpen}
                width='800px'
            >
                <div
                    className='px-4 py-4'>

                    <div className="flex items-center">
                        <h3 className="font-bold text-[20px] text-blue-400 lg:text-[32px]">
                            Configuración Decisiones
                        </h3>
                    </div>
                    <div className="flex items-center mb-[2px]">
                        <h1 className="font-normal text-[10px] text-blue-400 lg:text-[20px]">
                            {fundExpConfig.nomFondo}
                        </h1>
                    </div>

                    <div className="flex justify-end">
                        <CustomButton
                            variant="success"
                            sizes="sm"
                            type="button"
                            className="h-full gap-x-2.5"
                            onClick={additionalConfigModal.openModal}
                        >
                            Config. Adicionales
                        </CustomButton>
                    </div>

                    <div className='space-y-5 mt-4'>
                        {isFetchingListDecisionFundExp ? (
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
                                        {HEADER_COLUMNS_DECISIONS_FUNDEXPIRATION.map((col) => (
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
                                        const decisionFundExpConfig = listDecisionFundExp[virtualRow.index];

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
                                                <CustomTableCell
                                                    width='200px'
                                                    align='center'>
                                                    {decisionFundExpConfig.decisionCatalogDescription}
                                                </CustomTableCell>
                                                <CustomTableCell
                                                    width='90px'
                                                    align='center'>
                                                    <button type="button"
                                                        disabled={!DECISION_MODALS[decisionFundExpConfig.decisionCatalogId]}
                                                        onClick={() => handleOpenDecisionConfig(decisionFundExpConfig.id, decisionFundExpConfig.decisionCatalogId)}
                                                        className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-400 disabled:opacity-60"
                                                    >
                                                        <span>
                                                            <SearchFileIcon />
                                                        </span>
                                                    </button>
                                                </CustomTableCell>
                                            </TableRow>
                                        );
                                    })}
                                </CustomTableBody>
                            </CustomTableContainer>
                        )}

                        {isFetchingListDecisionFundExp ? (
                            <Skeleton
                                variant='rectangular'
                                width='100%'
                                height={50}
                            />
                        ) : (
                            <div className=' flex justify-between'>
                                <TotalElementSelect
                                    totalElement={totalElements}
                                    setUrlParams={setUrlPagParamsDecisions}
                                    size={urlPagParamsDecisions.size}
                                    lastOpntion={totalElements}
                                />
                                <PaginationTable
                                    totalPages={totalPages}
                                    setUrlParams={setUrlPagParamsDecisions}
                                    pageParams={urlPagParamsDecisions.page}
                                />
                            </div>
                        )}
                    </div>
                </div>

            </CustomModal>

            <DecisionModalsManager fundExpConfig={fundExpConfig} />

            {additionalConfigModal.open &&
                <ModalAdditionalConfigFundExp
                    isOpen={additionalConfigModal.open}
                    onClose={additionalConfigModal.closeModal}
                    fundExpConfig={fundExpConfig}
                />
            }

        </>

    )
}