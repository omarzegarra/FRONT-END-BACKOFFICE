import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useManageRenovationSAF } from "./useManageRenovationSAF";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { AddSquareIcon } from "@global/icons";
import { Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { HEADER_COLUMNS_AVAILABLE_FUNDS } from "modules/public-funds/const";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { IAvailableFundRenovResponse, IFundExpConfigDto } from "../../interfaces/fund-expiration.interface";
import { AvailableFundRenovRow } from "./AvailableFundRenovRow";
import { ModalFormAvailableFund } from "../FormAvailableFundExp/ModalFormAvailableFund";
import { useState } from "react";

interface IModalManageAccForm {
    isOpen: boolean;
    onClose: () => void;
    fundDecisionId: number;
    fundExpConfig: IFundExpConfigDto;
}

export const ManageRenovationSAF = ({
    isOpen,
    onClose,
    fundDecisionId,
    fundExpConfig
}: IModalManageAccForm) => {

    const {
        parentRef,
        virtualizer,
        isFetchingListAvailableFunds,
        listAvailableFunds,
        setUrlPagParamsAvaiFund,
        totalElements,
        totalPages,
        urlPagParamsAvaiFund,
        modalFormAvailableFund
    } = useManageRenovationSAF(fundDecisionId);

    const [availableFundEdit, setAvailableFundEdit] = useState<IAvailableFundRenovResponse>() 

    const handleOpenSaveForm = (formValue: IAvailableFundRenovResponse) => {
        setAvailableFundEdit(formValue)
        modalFormAvailableFund.openModal()
    }

    return (
        <>
            <CustomModal
                onClose={onClose}
                open={isOpen}
                width='1500px'
            >
                <div
                    className='px-4 py-4'>

                    <div className="flex items-center">
                        <h3 className="font-bold text-[20px] text-blue-400 lg:text-[32px]">
                            Renovación SAF
                        </h3>
                    </div>
                    <div className="flex items-center mb-[10px]">
                        <h1 className="font-normal text-[10px] text-blue-400 lg:text-[20px]">
                            {fundExpConfig.nomFondo}
                        </h1>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-center gap-y-4 gap-x-6 mt-4 xl:max-w-[100%] xl:ml-auto">

                        {/* Grupo 1 – Izquierda */}
                        <div className="grid grid-cols-2 gap-2"></div>

                        {/* Spacer */}
                        <div className="hidden lg:block" />

                        {/* Grupo 2 – Derecha */}
                        <div className="grid grid-cols-1 lg:grid-cols-1 gap-x-4 gap-y-4">
                            <CustomButton
                                variant='success'
                                sizes='sm'
                                type='button'
                                className="w-full h-full"
                                onClick={() => handleOpenSaveForm(null)}
                            >
                                <AddSquareIcon />
                                Fondo Disponible
                            </CustomButton>
                        </div>
                    </div>

                    <div className='space-y-5 mt-4'>
                        {isFetchingListAvailableFunds ? (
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
                                        {HEADER_COLUMNS_AVAILABLE_FUNDS.map((col) => (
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
                                        const availableFund = listAvailableFunds[virtualRow.index];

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
                                                <AvailableFundRenovRow
                                                    key={virtualRow.index}
                                                    availableFundExp={availableFund}
                                                    handleOpenEditForm={handleOpenSaveForm}
                                                />
                                            </TableRow>
                                        );
                                    })}
                                </CustomTableBody>
                            </CustomTableContainer>
                        )}

                        {isFetchingListAvailableFunds ? (
                            <Skeleton
                                variant='rectangular'
                                width='100%'
                                height={50}
                            />
                        ) : (
                            <div className=' flex justify-between'>
                                <TotalElementSelect
                                    totalElement={totalElements}
                                    setUrlParams={setUrlPagParamsAvaiFund}
                                    size={urlPagParamsAvaiFund.size}
                                    lastOpntion={totalElements}
                                />
                                <PaginationTable
                                    totalPages={totalPages}
                                    setUrlParams={setUrlPagParamsAvaiFund}
                                    pageParams={urlPagParamsAvaiFund.page}
                                />
                            </div>
                        )}
                    </div>
                </div>

            </CustomModal>

            {modalFormAvailableFund.open &&
                <ModalFormAvailableFund
                    isOpen={modalFormAvailableFund.open}
                    onClose={modalFormAvailableFund.closeModal}
                    fundDecisionId={fundDecisionId}
                    fundExpConfig={fundExpConfig}
                    availableFund={availableFundEdit}
                />
            }
        </>

    )
}