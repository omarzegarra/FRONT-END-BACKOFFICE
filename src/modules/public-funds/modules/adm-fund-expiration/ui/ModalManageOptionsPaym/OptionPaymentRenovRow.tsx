import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell"
import { IFundExpConfigDto, IFundExpConfigResponse, IOptionsPaymentResponse } from "../../interfaces/fund-expiration.interface"
import { PencilEditIcon } from "@global/icons"
import { CustomSwitchEnable } from "modules/public-funds/atoms/CustomSwitchEnable"
import { useUpdateStatusOptionPay } from "../../hooks/useUpdateStatusOptionPay";

interface IRowProps {
    optionPaymentConfig: IOptionsPaymentResponse;
    fundExpConfig: IFundExpConfigDto;
    handleOpenFormOption: (selectedRow: IOptionsPaymentResponse) => void
}

export const OptionPaymentRenovRow = ({ optionPaymentConfig, fundExpConfig, handleOpenFormOption }: IRowProps) => {

    const { updateStatusOptionAsync } = useUpdateStatusOptionPay();

    const handleSwitchChange = (value: boolean) => {
        updateStatusOptionAsync({
            optionConfigId: optionPaymentConfig.id,
            enabled: value ? 'S' : 'N'
        });
    };

    return (

        <>
            <>
                <CustomTableCell
                    width='200px'
                    align='center'>
                    {optionPaymentConfig.optionCatalogDescription}
                </CustomTableCell>
                <CustomTableCell
                    width='180px'
                    align='center'>
                    <div className='flex items-center justify-center'>
                        <CustomSwitchEnable
                            checked={optionPaymentConfig.enabled === "S"}
                            onChange={handleSwitchChange}
                            msgConfirmation={"¿Está seguro que desea inhabilitar la opción " + optionPaymentConfig.optionCatalogDescription + "?"}
                        />
                    </div>
                </CustomTableCell>
                <CustomTableCell
                    width='90px'
                    align='center'>
                    {optionPaymentConfig.agents.length}
                </CustomTableCell>
                <CustomTableCell
                    width='200px'
                    align='center'>
                    {optionPaymentConfig.accountAlias}
                </CustomTableCell>
                <CustomTableCell
                    width='90px'
                    align='center'>
                    <button type="button"
                        onClick={() => handleOpenFormOption(optionPaymentConfig)}
                    >
                        <span>
                            <PencilEditIcon color="primary" />
                        </span>
                    </button>
                </CustomTableCell>

            </>

        </>
    )
}