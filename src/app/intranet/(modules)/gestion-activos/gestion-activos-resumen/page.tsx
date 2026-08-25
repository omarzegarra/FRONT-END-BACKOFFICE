import { RowSelectProvider } from "@global/providers/RowSelectProvider";
import { AssetManagementResumContainer } from "modules/asset-management/modules/asset-management-resum/AssetManagementResumContainer";
import { Suspense } from "react";

const AssetManagementResumPage = () => {
    return (
        <RowSelectProvider>
            <Suspense>
                <AssetManagementResumContainer/>
            </Suspense>
        </RowSelectProvider>
    )
};

export default AssetManagementResumPage;