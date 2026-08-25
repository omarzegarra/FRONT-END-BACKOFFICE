import { TableRow } from "@mui/material";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { RowSubscriptionDeposits } from "./RowSubscriptionDeposits";
import { IMutualFundSubscriptionDeposit } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { TABLE_DEPOSITS_INDIVIDUAL_COLUMNS } from "modules/mutual-funds/const";

interface Props {
    parentRef,
    virtualizer,
    deposits: IMutualFundSubscriptionDeposit[]
}

export const DepositsTable = ({ parentRef, virtualizer, deposits }: Props) => {
    return (
        <CustomTableContainer
            classNameTable='rounded-2xl overflow-hidden'
            parentRef={parentRef}
            data={virtualizer.getVirtualItems()}>
        
            <CustomTableHead>
                <TableRow>
                    {TABLE_DEPOSITS_INDIVIDUAL_COLUMNS.map((col) => (
                        <CustomTableCell
                            align='center'
                            key={col.id}>
                            {col.label}
                        </CustomTableCell>
                    ))}
                </TableRow>
            </CustomTableHead>
            <CustomTableBody virtualizer={virtualizer}>
                {virtualizer.getVirtualItems().map((virtualRow) => {
                    const deposit = deposits[virtualRow.index];

                    return (
                        <TableRow
                            data-index={virtualRow.index}
                            key={virtualRow.index}
                            ref={virtualizer.measureElement}
                            style={{
                                width: '100%',
                                backgroundColor: '#FFF',
                            }}>
                            <RowSubscriptionDeposits
                                key={virtualRow.index}
                                deposit={deposit}
                            />
                        </TableRow>
                    );
                })}
            </CustomTableBody>
        </CustomTableContainer>
    )
}
