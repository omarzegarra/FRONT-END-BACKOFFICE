import { Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { HEADER_COLUMNS_CONFIG_FUNDEXPIRATION } from "modules/public-funds/const";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { useFundExpConfigTable } from "./useFundExpConfigTable";
import { FundExpirationConfigRow } from "./FundExpConfigRow";
import { ManageMethodFundExp } from "../ModalManageMethodExp/ManageMethodFundExp";
import { ManageDecisionFundExp } from "../ModalManageDecisionExp/ManageDecisionFundExp";
import { ManageOptionPayment } from "../ModalManageOptionsPaym/ManageOptionPayment";
import { IFundExpConfigResponse, IFundExpInfoViewResponse } from "../../interfaces/fund-expiration.interface";
import { ModalFundExpirationInfo } from "./ModalFundExpirationInfo";
import { useModal } from "@global/hooks/useModal";
import { useFundExpirationContext } from "../../provider/FundExpirationProvider";

interface IFundExpProps {
    fundExpInfo: IFundExpInfoViewResponse;
    openModalManageForm: (itemRow: IFundExpConfigResponse) => void;
}

export const FundExpConfigTable = ({ fundExpInfo, openModalManageForm }: IFundExpProps) => {

    const { isFetchingListFundExpConfig,
        listFundExpirationConfig,
        parentRef,
        urlPagParamsFundExpConfig,
        setUrlPagParamsFundExpConfig,
        totalElements,
        totalPages,
        virtualizer,
        fundExpConfigDto,
        setFundProcessId, fundProcessId,
        modalManageDecision, modalManageOption, modalManageMethod
    } = useFundExpConfigTable(fundExpInfo)

    const modalInfo = useModal();

    const handleOpenModalInfo = (id: string) => {
        setFundProcessId(id);
        modalInfo.openModal();
    };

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
                            {HEADER_COLUMNS_CONFIG_FUNDEXPIRATION.map((col) => (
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
                                    <FundExpirationConfigRow
                                        key={virtualRow.index}
                                        fundExpConfig={fundExpConfig}
                                        openModalManageDecision={modalManageDecision.openModalCustom}
                                        openModalManageMethod={modalManageMethod.openModalCustom}
                                        openModalManageOption={modalManageOption.openModalCustom}
                                        openModalManageForm={openModalManageForm}
                                        openModalInfo={handleOpenModalInfo}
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
                        setUrlParams={setUrlPagParamsFundExpConfig}
                        size={urlPagParamsFundExpConfig.size}
                        lastOpntion={totalElements}
                    />
                    <PaginationTable
                        totalPages={totalPages}
                        setUrlParams={setUrlPagParamsFundExpConfig}
                        pageParams={urlPagParamsFundExpConfig.page}
                    />
                </div>
            )}

            {modalManageMethod.open &&
                <ManageMethodFundExp
                    isOpen={modalManageMethod.open}
                    onClose={modalManageMethod.closeModal}
                    fundExpConfig={fundExpConfigDto}
                />
            }

            {modalManageDecision.open &&
                <ManageDecisionFundExp
                    isOpen={modalManageDecision.open}
                    onClose={modalManageDecision.closeModal}
                    fundExpConfig={fundExpConfigDto}
                />
            }

            {modalManageOption.open &&
                <ManageOptionPayment
                    isOpen={modalManageOption.open}
                    onClose={modalManageOption.closeModal}
                    fundExpConfig={fundExpConfigDto}
                />
            }

            {modalInfo.open &&
                <ModalFundExpirationInfo
                    isOpen={modalInfo.open}
                    onClose={modalInfo.closeModal}
                    fundProcessId={fundProcessId}
                />
            }

        </div>
    )
}