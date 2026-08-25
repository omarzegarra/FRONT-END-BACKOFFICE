'use client';

import { RowSelectProvider } from "@global/providers/RowSelectProvider";
import { FilterBoxAssetManagementResum } from "./ui/FilterBoxAssetManagementResum/FilterBoxAssetManagementResum";
import { AssetManagementTableResum } from "./ui/AssetManagementTableResum/AssetManagementTableResum";

export const AssetManagementResumContainer = () => {

    return (
        <RowSelectProvider>
            <div className="w-full space-y-4">
                <FilterBoxAssetManagementResum/>
                <AssetManagementTableResum/>
            </div>
        </RowSelectProvider>
    )
}