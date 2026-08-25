import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { IResultConciliationFormatted } from "modules/conciliations-saf/conciliation-cavali/interfaces/conciliation-cavali.interface";

interface Props {
    detailedListData: IResultConciliationFormatted;
}

export const RowDetailedList = ({ detailedListData }: Props) => {
    return (
        <>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{detailedListData.intermCode}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{detailedListData.intermName}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{detailedListData.codRut}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{detailedListData.fundCode}</span>

            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{detailedListData.fundName}</span>

            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{detailedListData.participantCode} - {detailedListData.participant}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{detailedListData.quotasCavali}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{detailedListData.quotasPurchased}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{detailedListData.quotasSold}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{detailedListData.quotasSaf}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{detailedListData.stockDiff}</span>
            </CustomTableCell>

        </>
    );
};
