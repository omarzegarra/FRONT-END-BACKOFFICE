import ClientFundExpFilters from "./MainManageClient/ClientFundExpirationFilters/ClientFundExpFilters"
import { ClientFundExpirationTable } from "./MainManageClient/ClientFundExpirationTable/ClientFundExpirationTable"
import { useClientFundExpContext } from "../provider/ClientFundExpProvider"
import { ManageClientDetail } from "./ManageClientDetail/ManageClientDetail"

export const ClientFundExpManage = () => {

    const { selectedClientFundExp } = useClientFundExpContext()

    return (
        <>
            {selectedClientFundExp
                ? <ManageClientDetail />
                : <>
                    <ClientFundExpFilters />
                    <ClientFundExpirationTable />
                </>
            }
        </>
    )
}
