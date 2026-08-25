import { ILoadedFileFormatted } from "modules/conciliations-saf/interm-file-process/interfaces/interm-file.interface";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";

interface Props {
    loadedFileData: ILoadedFileFormatted;
}

export const RowCargaInicial = ({ loadedFileData }: Props) => {
    return (
        <>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{loadedFileData.fundCode}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{loadedFileData.fundName}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{loadedFileData.isin}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{loadedFileData.intermCode}</span>

            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{loadedFileData.intermName}</span>

            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{loadedFileData.numberRecords}</span>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <span>{loadedFileData.numberErrors}</span>
            </CustomTableCell>
        </>
    );
};
