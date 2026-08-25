import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { IQuorumHistoryResp } from "../../interface/quorum.interface";

interface QuorumRowProps {
    quorumInfo: IQuorumHistoryResp
}

export const QuorumRow = ({ quorumInfo }: QuorumRowProps) => {

    return (
        <>
            <CustomTableCell
                width='100px'
                align='center'>
                {quorumInfo.codFon}
            </CustomTableCell>
            <CustomTableCell
                width='300px'
                align='center'>
                {quorumInfo.nomFon}
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                {quorumInfo.fechaCierre}
            </CustomTableCell>
            <CustomTableCell
                width='100px'
                align='center'>
                {quorumInfo.quorum} %
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                {quorumInfo.nroCuotas}
            </CustomTableCell>
            
        </>
    );
};