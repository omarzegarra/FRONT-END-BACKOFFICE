import { useForm } from "react-hook-form";
import { depositRenovationSchema, DepositRenovationSchema } from "../../schema/client-fundexp.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useModal } from "@global/hooks/useModal";
import { useGetDepositFormTypes } from "../../hooks/useGetDepositFormTypes";
import { useSaveDeposit } from "../../hooks/useSaveDeposit";
import { useDownloadDeposit } from "../../hooks/useDownloadDeposit";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { depositSchemaToVoucherRequest } from "../../adapter/client-fundexp.adapter";
import { useVoucherStore } from "../../store/useVoucherStore";
import { useClientFundExpContext } from "../../provider/ClientFundExpProvider";
import { useGetAccountForDeposits } from "../../hooks/useGetAccountForDeposits";
import { useGetVouchersByDepositIds } from "../../hooks/useGetVouchersByDepositIds";
import { useValidateOperationNumVoucher } from "../../hooks/useValidateOperationNumVoucher";
import { useEffect } from "react";

export const useVoucherManagement = (fundCode: number, increaseAmount: number,
    updateValidationStatus: (errorType: string, newStatus: boolean, message?: string) => void) => {

    const modalMethods = useModal();
    const user = useAuthStore(state => state.user);
    const deposits = useVoucherStore(state => state.deposits)
    const unbindDeposit = useVoucherStore(state => state.unbindDeposit)
    const { currentClientDecision, selectedClientFundExp } = useClientFundExpContext()

    const formMethods = useForm<DepositRenovationSchema>({
        mode: "all",
        resolver: yupResolver(depositRenovationSchema)
    })
    const { control, handleSubmit, reset, formState: { errors, isValid }, watch } = formMethods

    const watchOpeNumber = watch("depositNumber")

    /* ************************************ QUERYS **************************************** */
    const { listAccountsByFund, isFetchingListAccountsByFund } = useGetAccountForDeposits(fundCode)
    const { listDepositFormTypes, isFetchingDepositFormTypes } = useGetDepositFormTypes()
    const { listDeposits, isFetchingListDeposits } = useGetVouchersByDepositIds({
        fundCode: fundCode,
        depositIds: deposits
            .filter(d => d.bind)
            .map(d => d.id)
    });
    const { isValidOperationNumVoucher, isFetchingValidateOperationNumVoucher } = useValidateOperationNumVoucher(watchOpeNumber)

    const { saveDepositAsync } = useSaveDeposit();
    const { downloadDepositAsync } = useDownloadDeposit()

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listDeposits,
        estimateSize: 200,
    });

    const registerTotalAmount = listDeposits.reduce((sum, v) => sum + v.amount, 0)
    const remainingAmount = registerTotalAmount - increaseAmount

    const onSubmit = async (data: DepositRenovationSchema) => {
        console.log("data submit", data);
        const payload = depositSchemaToVoucherRequest(data, user, currentClientDecision.id);
        await saveDepositAsync(payload);
        modalMethods.closeModal()
    }

    const handleAddDeposit = () => {
        reset({})
        modalMethods.openModal()
    }

    const handleDownloadVoucher = (depositId: number) => {
        downloadDepositAsync(depositId)
    }

    const handleDeleteDeposit = (id: number) => {
        unbindDeposit(id)
    }

    useEffect(() => {
        console.log("render - registerAmount o increaseAmount")

        if (!registerTotalAmount && !increaseAmount) return;

        registerTotalAmount !== increaseAmount
            ? updateValidationStatus("v4_deposits_amount", false)
            : updateValidationStatus("v4_deposits_amount", true)

    }, [registerTotalAmount, increaseAmount])


    return {
        formMethods,
        control,
        handleSubmit,
        onSubmit,
        errors,
        isValid,
        listAccountsByFund, isFetchingListAccountsByFund,
        listDepositFormTypes, isFetchingDepositFormTypes,
        listDeposits, isFetchingListDeposits,
        parentRef,
        virtualizer,
        handleDeleteDeposit,
        handleDownloadVoucher,
        handleAddDeposit,
        modalMethods,
        registerTotalAmount,
        selectedClientFundExp,
        remainingAmount,
        isValidOperationNumVoucher,
        isFetchingValidateOperationNumVoucher
    };
}