import { CheckIcon } from "@global/icons";
import { CloseIcon } from "@global/icons/CloseIcon";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { ISummaryConciliationFormatted } from "modules/conciliations-saf/conciliation-cavali/interfaces/conciliation-cavali.interface";

interface Props {
    summaryConciliationData: ISummaryConciliationFormatted;
}

export const RowSummaryList = ({ summaryConciliationData }: Props) => {
    return (
        <>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{summaryConciliationData.codSaf}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{summaryConciliationData.fundName}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{summaryConciliationData.isin}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{summaryConciliationData.quotasSaf}</span>

            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{summaryConciliationData.quotasCavali}</span>

            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{summaryConciliationData.stockDiff}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                {
                    summaryConciliationData.existDiffQuota ?
                        <CloseIcon iconColor="#FF0000" size={30} /> :
                        <CheckIcon className="text-green-500" />
                }
            </CustomTableCell>
        </>
    );
};
