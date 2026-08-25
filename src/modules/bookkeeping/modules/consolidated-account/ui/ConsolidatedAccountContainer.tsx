'use client';

import { RowSelectProvider } from "@global/providers/RowSelectProvider";
import { FilterBoxConsolidatedAccount } from "../filterbox-consolidated-account/FilterBoxConsolidatedAccount";
import { ConsolidatedaccountTable } from "../consolidated-account-table/ConsolidatedaccountTable";

export const ConsolidatedAccountContainer = () => {
    return (
        <RowSelectProvider>
            <div className="w-full space-y-4">
                <FilterBoxConsolidatedAccount/>
                <ConsolidatedaccountTable/>
            </div>
        </RowSelectProvider>
    );
};