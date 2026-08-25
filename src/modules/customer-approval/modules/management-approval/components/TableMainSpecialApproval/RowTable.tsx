import {
    ArrowDownIcon,
    DocumentTextIcon,
    DocumentUploadIcon,
    MessageEditIcon,
} from '@global/icons';
import { TableRow } from '@mui/material';
import { useEffect, useState } from 'react';

import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { useRowSelection } from '@global/providers/RowSelectionProvider';

// import { ModalInvoices } from '../ModalInvoices/ModalInvoices';
import { BoxStatusOperation } from '@ui/Atoms/BoxStatusOperation/BoxStatusOperation';
import { ButtonComments } from '@ui/Atoms/ButtonComments/ButtonComments';
import { ModalCommentsStatus } from '@ui/Atoms/ModalCommentsStatus/ModalCommentsStatus';
// import { ModalSendLetter } from '../ModalSendLetter/ModalSendLetter';
import { ModalManagementHistory } from '@ui/Atoms/ModalManagementHistory/ModalManagementHistory';
import { currencyFormat } from '@global/utils/currencyFormat';
import { DocumentViewer } from 'modules/values/modules/custody/components/DocumentViewer/DocumentViewer';
import {
    ICustodyLetter,
    SelectedCodes,
} from 'modules/values/interfaces/response/custody-letter.interface';
// import { useEditNumber } from '../../hooks/useEditNumber';
import { ModalEditNumber } from 'modules/values/components/ModalEditNumber/ModalEditNumber';
import { CollapseTable } from 'modules/values/components/CollapseTable';
import { FilePreview } from '@ui/Atoms/FilePreview/FilePreview';
import { VirtualItem, Virtualizer } from '@tanstack/react-virtual';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { FileUploadModal } from 'modules/values/components/FileUpload/FileUploadModal';

interface Props {
    data: ICustodyLetter;
    virtualRow: VirtualItem;
    rowVirtualizer: Virtualizer<HTMLDivElement, HTMLTableRowElement>;
}

export const RowTable = ({ data, virtualRow, rowVirtualizer }: Props) => {
    const [selectedCodes, setSelectedCodes] = useState<SelectedCodes>(null);
    const [open, setOpen] = useState(false);

    const { handleSelectRow, selectRow } = useRowSelection();

    // const {
    //     editNumber: isOpenEditNumber,
    //     handleCloseEditNumber,
    //     handleCloseUploadInvoices,
    //     handleOpenUploadInvoices,
    //     uploadInvoices: isOpenUploadInvoices,
    //     documentViewer: isOpenDocumentViewer,
    //     handelOpenDocumentViewer,
    //     handleCloseDocumentViewer,
    //     commentsStatus: isOpenCommentsStatus,
    //     handleOpenCommentsStatus,
    //     handleCloseCommentsStatus,
    //     currentValue,
    //     handleOpenEditNumber,
    //     handleCloseManagementHistory,
    //     handleOpenManagementHistory,
    //     isOpenManagementHistory,
    //     sendLetter,
    //     filePreview,
    //     handleOpenFilePreview,
    //     fileUploadValueModal,
    //     handleUploadFileValue,
    //     isPendingUploadFile,
    // } = useEditNumber(data);

    useEffect(() => {
        setSelectedCodes({
            companyCode: data.companyCode,
            letterCode: data.letterCode,
            userRegLetter: data.userRegLetter,
        });
    }, [data]);

    return (
        <>
            {/* {sendLetter.open && (
                <ModalSendLetter
                    open={sendLetter.open}
                    codes={selectedCodes}
                    handleClose={sendLetter.closeModal}
                />
            )}
            {isOpenCommentsStatus && (
                <ModalCommentsStatus
                    codes={selectedCodes}
                    currentValue={currentValue}
                    open={isOpenCommentsStatus}
                    onClose={handleCloseCommentsStatus}
                    queryName='get-custody'
                />
            )}
            {isOpenManagementHistory && (
                <ModalManagementHistory
                    codes={selectedCodes}
                    currentValue={currentValue}
                    open={isOpenManagementHistory}
                    onClose={handleCloseManagementHistory}
                />
            )}
            {isOpenEditNumber && (
                <ModalEditNumber
                    codes={selectedCodes}
                    open={isOpenEditNumber}
                    currentValue={currentValue}
                    username={data.nameCustomer}
                    handleClose={handleCloseEditNumber}
                />
            )}
            {isOpenUploadInvoices && (
                <ModalInvoices
                    codes={selectedCodes}
                    open={isOpenUploadInvoices}
                    handleClose={handleCloseUploadInvoices}
                />
            )}
            {isOpenDocumentViewer && (
                <DocumentViewer
                    codes={selectedCodes}
                    open={isOpenDocumentViewer}
                    onClose={handleCloseDocumentViewer}
                />
            )}
            {filePreview.open && (
                <FilePreview
                    open={filePreview.open}
                    handleClose={filePreview.closeModal}
                    fileUrl={currentValue.uriUploadFile}
                />
            )}
            {fileUploadValueModal.open && (
                <FileUploadModal
                    open={fileUploadValueModal.open}
                    isPending={isPendingUploadFile}
                    uploadFile={handleUploadFileValue}
                    isExistFile={false}
                    onClose={fileUploadValueModal.closeModal}
                />
            )} */}

            <TableRow
                data-index={virtualRow.index}
                className={`${
                    selectRow.includes(data) ? 'bg-skyblue-150' : 'bg-white'
                }`}
                ref={rowVirtualizer.measureElement}
                style={{
                    transform: `translateY(${virtualRow.start}px)`,
                    position: 'absolute',
                    width: '100%',
                }}>
                <CustomTableCell
                    align='center'
                    width='120px'>
                    <div className='flex flex-col items-center'>
                        <h3>TOTAL: ({data.numberValues})</h3>
                        <CustomCheckbox
                            checked={selectRow.includes(data)}
                            onChange={() => handleSelectRow(data)}
                        />
                        <button onClick={() => setOpen(!open)}>
                            <ArrowDownIcon sx={{}} />
                        </button>
                    </div>
                </CustomTableCell>
                <CustomTableCell
                    width='120px'
                    className='hover:bg-skyblue-150 cursor-pointer transition-all duration-300 focus:outline-none focus:ring-0'
                    align='center'
                    // onClick={handelOpenDocumentViewer}
                >
                    <DocumentTextIcon
                        sx={{
                            marginRight: '10px',
                        }}
                    />
                    {data.letterCode}
                </CustomTableCell>
                <CustomTableCell
                    width='120px'
                    align='center'>
                    {data.dateRegLetter}
                    <br />
                    {data.hourRegLetter}
                </CustomTableCell>
                <CustomTableCell
                    width='150px'
                    align='center'>
                    {data.customerCode} - {data.nameCustomer}
                </CustomTableCell>
                <CustomTableCell
                    width='158px'
                    align='center'>
                    <div className='flex flex-col gap-y-2'>
                        <button
                            className='btn-transparent-rounded flex items-center w-[140px] justify-between'
                            // onClick={sendLetter.openModal}
                        >
                            <div className='flex items-center justify-center rounded-full w-6 h-6 bg-gray-100'>
                                <DocumentUploadIcon
                                    sx={{
                                        width: '17px',
                                        height: '17px',
                                        color: 'gray.200',
                                    }}
                                />
                            </div>
                            Cargar carta
                        </button>
                        <button
                            className='btn-transparent-rounded flex items-center w-[140px] justify-between'
                            // onClick={handleOpenUploadInvoices}
                            >
                            <div className='flex items-center justify-center rounded-full w-6 h-6 bg-skyblue-700'>
                                <DocumentUploadIcon
                                    sx={{
                                        width: '17px',
                                        height: '17px',
                                        color: 'blue.200',
                                    }}
                                />
                            </div>
                            Cargar facturas
                        </button>
                    </div>
                </CustomTableCell>
                <CustomTableCell
                    width='150px'
                    align='center'>
                    <div className='flex flex-col gap-4 items-center'>
                        <div
                            className='flex items-center gap-1 cursor-pointer'
                            onClick={() =>
                                data.values[0].isExistUploadFile 
                                // && handleOpenFilePreview(data.values[0])
                            }>
                            <DocumentTextIcon
                                sx={{
                                    marginRight: '10px',
                                }}
                            />
                            {data.values[0].valueCode}
                        </div>

                        <DocumentUploadIcon
                            // onClick={() => fileUploadValueModal.openModal(data.values[0])}
                            sx={{
                                width: '25px',
                                height: '25px',
                                color: 'blue.200',
                                cursor: 'pointer',
                            }}
                        />
                    </div>
                </CustomTableCell>
                <CustomTableCell
                    align='center'
                    className='hover:bg-skyblue-150 cursor-pointer transition-all duration-300'
                    // onClick={() => handleOpenEditNumber(data.values[0])}
                    width='140px'>
                    <div className='flex flex-col gap-y-2 items-center justify-center'>
                        <MessageEditIcon sx={{ color: '#292D32', fontSize: '24px' }} />
                        {data.values[0].memotechnical} {data.values[0].isinValue}
                    </div>
                </CustomTableCell>
                <CustomTableCell
                    width='140px'
                    align='center'>
                    <span className='underline decoration-solid'>
                        {data.values[0].typeDocDescription}
                    </span>
                </CustomTableCell>
                <CustomTableCell
                    width='140px'
                    align='center'>
                    {data.values[0].docNumberValue}
                </CustomTableCell>
                <CustomTableCell
                    width='140px'
                    align='center'>
                    {data.values[0].descCurrencyValue}{' '}
                    {currencyFormat(data.values[0].amountValue)}
                </CustomTableCell>
                <CustomTableCell
                    width='140px'
                    align='center'>
                 {data.values[0].codRequiredValue} - {data.values[0].nameRequiredValue}
                </CustomTableCell>
                <CustomTableCell
                    width='120px'
                    align='center'>
                    {data.values[0].dateIssueValue}
                </CustomTableCell>
                <CustomTableCell
                    width='120px'
                    align='center'>
                    {data.values[0].dateExpirationValue}
                </CustomTableCell>
                <CustomTableCell
                    width='268px'
                    align='center'>
                    <div className='flex flex-col items-center justify-center gap-y-3'>
                        <BoxStatusOperation status={+data.values[0].codeStateValue} />
                        <ButtonComments
                            // onclick={() => handleOpenCommentsStatus(data.values[0])}
                            coment={data.values[0].numComentValue}
                        />
                    </div>
                </CustomTableCell>
                <CustomTableCell
                    width='180px'
                    align='center'>
                    <div className='flex justify-center'>
                        {data.values[0].desFlagConf1Value} <br />
                        {data.values[0].hourConf1Value}
                    </div>
                </CustomTableCell>
            </TableRow>
            {open && (
                <div
                    style={{
                        position: 'absolute',
                        width: '100%',
                        top: virtualRow.start + virtualRow.size,
                        left: 0,
                        backgroundColor: 'white',
                        zIndex: 10,
                    }}>
                    <CollapseTable
                        open={open}
                        values={data.values.filter((_, index) => index !== 0)}
                        // handleEditnumber={handleOpenEditNumber}
                        // handleCommentsStatus={handleOpenCommentsStatus}
                        // handleManagementHistory={handleOpenManagementHistory}
                        // handleOpenFilePreview={handleOpenFilePreview}
                        // handleUploadFileValue={fileUploadValueModal.openModal}
                    />
                </div>
            )}
        </>
    );
};
