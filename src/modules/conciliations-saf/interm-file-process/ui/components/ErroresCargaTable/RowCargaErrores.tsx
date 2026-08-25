import { IErrorFileFormatted } from "modules/conciliations-saf/interm-file-process/interfaces/interm-file.interface";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";

interface Props {
    errorFileData: IErrorFileFormatted;
}

export const RowCargaErrores = ({ errorFileData }: Props) => {
    return (
        <>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{errorFileData.intermCode}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{errorFileData.isin}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{errorFileData.fundName}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{errorFileData.rut}</span>

            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{errorFileData.participant}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{errorFileData.cavali}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{errorFileData.error}</span>
            </CustomTableCell>
        </>
    );
};
