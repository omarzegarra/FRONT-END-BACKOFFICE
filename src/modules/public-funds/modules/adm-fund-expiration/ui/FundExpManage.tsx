import { useEffect } from "react"
import { useFundExpirationContext } from "../provider/FundExpirationProvider"
import FundExpirationFilters from "./MainFundExpiration/FundExpirationFilters/FundExpirationFilters"
import { FundExpirationTable } from "./MainFundExpiration/FundExpirationTable/FundExpirationTable"
import { ManageAccountFundExp } from "./ModalManageAccount/ManageAccountFundExp"
import { usePathname, useRouter } from "next/navigation"
import { FundExpirationView } from "./ManageFundExpProcess/FundExpirationView"
import { ModalFormAccFundExp } from "./FormAccountsFund/ModalFormAccFundExp"

export const FundExpManage = () => {

    const { modalManageAccFundExp, modalAccFundExpForm, accountfundExpForm, fundExpInfo } = useFundExpirationContext()

    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        router.replace(pathname);
    }, []);

    return (

        <>
            {
                modalManageAccFundExp.open && (
                    <ManageAccountFundExp
                        isOpen={modalManageAccFundExp.open}
                        onClose={modalManageAccFundExp.closeModal}
                    />
                )
            }

            {
                modalAccFundExpForm.open && (
                    <ModalFormAccFundExp
                        isOpen={modalAccFundExpForm.open}
                        onClose={modalAccFundExpForm.closeModal}
                        selectedRow={accountfundExpForm}
                    />
                )
            }

            {!!fundExpInfo
                ? <div className="flex justify-center items-start px-4 pt-2">
                    <div className="w-[85%]">
                        <FundExpirationView fundExpirationInfo={fundExpInfo}/>
                    </div>
                  </div>
                : <>
                    <FundExpirationFilters />
                    <FundExpirationTable />
                </>
            }
        </>
    )
}