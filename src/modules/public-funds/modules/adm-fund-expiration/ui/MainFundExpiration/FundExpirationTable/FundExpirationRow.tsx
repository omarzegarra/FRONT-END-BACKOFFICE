import { LinkIcon, PencilEditIcon } from "@global/icons"
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell"
import { IFundExpInfoViewResponse } from "../../../interfaces/fund-expiration.interface"
import { DISTRI_UTILIDADES_FONDOS, TYPE_COLOCATION_FONDOS } from "modules/public-funds/const"
import { useFundExpirationContext } from "../../../provider/FundExpirationProvider"
import { isEmptyValue } from "modules/public-funds/utils/formatUtils"

interface FundExpConfigRowProps {
    fundExpConfig: IFundExpInfoViewResponse,
    openModalFundExpMainForm: (t: IFundExpInfoViewResponse) => void
}

export const FundExpirationRow = ({ fundExpConfig, openModalFundExpMainForm }: FundExpConfigRowProps) => {

    const { setFundExpInfo } = useFundExpirationContext()

    return (
        <>
            <>
                <CustomTableCell
                    width='90px'
                    align='center'>
                    {fundExpConfig.fundCode}
                </CustomTableCell>
                <CustomTableCell
                    width='220px'
                    align='center'>
                    {fundExpConfig.fundName}
                </CustomTableCell>
                <CustomTableCell
                    width='120px'
                    align='center'>
                    {
                        !!fundExpConfig.placementType
                            ? TYPE_COLOCATION_FONDOS[fundExpConfig.placementType]
                            : ''
                    }
                </CustomTableCell>
                <CustomTableCell
                    width='130px'
                    align='center'>
                    {
                        !!fundExpConfig.utilityDistribution
                            ? DISTRI_UTILIDADES_FONDOS[fundExpConfig.utilityDistribution]
                            : ''
                    }
                </CustomTableCell>
                <CustomTableCell
                    width='100px'
                    align='center'>
                    {!isEmptyValue(fundExpConfig.rate) ? fundExpConfig.rate + ' %' : '-'}
                </CustomTableCell>
                <CustomTableCell
                    width='100px'
                    align='center'>
                    {!isEmptyValue(fundExpConfig.term) ? fundExpConfig.term : '-'}
                </CustomTableCell>

                <CustomTableCell width="120px" align="center">
                    {!isEmptyValue(fundExpConfig.expirationDate) ? fundExpConfig.expirationDate : '-'}
                </CustomTableCell>

                <CustomTableCell
                    width='120px'
                    align='center'>
                    {fundExpConfig.durationDate}
                </CustomTableCell>

                <CustomTableCell
                    width='120px'
                    align='center'>
                    {fundExpConfig.nominalQuotaValue}
                </CustomTableCell>

                <CustomTableCell
                    width='140px'
                    align='center'>
                    {!isEmptyValue(fundExpConfig.expirationQuote) ? fundExpConfig.expirationQuote : '-'}
                </CustomTableCell>

                <CustomTableCell
                    width='140px'
                    align='center'>
                    {!isEmptyValue(fundExpConfig.paymentDate) ? fundExpConfig.paymentDate : '-'}
                </CustomTableCell>

                <CustomTableCell
                    width='120px'
                    align='center'>

                    <div className="flex items-center justify-center gap-4">
                        <button
                            type="button"
                            onClick={() => setFundExpInfo(fundExpConfig)}
                            className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                            disabled={false}
                        >
                            <LinkIcon />
                        </button>

                        <button
                            type="button"
                            onClick={() => openModalFundExpMainForm(fundExpConfig)}
                            className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                            disabled={false}
                        >
                            <PencilEditIcon />
                        </button>
                    </div>
                </CustomTableCell>
            </>

        </>

    )
}