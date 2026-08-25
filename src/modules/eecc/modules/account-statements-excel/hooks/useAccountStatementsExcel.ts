import { useModal } from "@global/hooks/useModal";
import { useForm } from "react-hook-form";
import { accountStatementsExcelSchema, AccountStatementsExcelSchema } from "../schemas/account-statements-excel.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useCustomers } from "modules/values/hooks/useCustomers";
import { useMutation } from "@tanstack/react-query";
import { generateAccountExcelStatement } from "../services/account-statements-excel.service";
import { GenerateAccountStatementseExcelRequest } from "../interfaces/account-statements-excel.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { getTokenFromCookie } from "@global/utils/cookies";
import { formatAccountStatementAdapter } from "../adapter/account-statements-excel.adapter";

export const useAccountExcelStatements = () => {
    const modalMethods = useModal();
    const [search, setSearch] = useState("");
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { control, handleSubmit, formState: { isValid } } = useForm<AccountStatementsExcelSchema>({
        resolver: yupResolver(accountStatementsExcelSchema),
    });

    const { dataCustomers, isFetchingCustomers } = useCustomers(
        "21",
        search
    );

    const token = getTokenFromCookie();

    const { mutateAsync } = useMutation({
        mutationFn: async (data: GenerateAccountStatementseExcelRequest) => {
            setLoader(true);
            return await generateAccountExcelStatement(data);
        },
        onSuccess: (data) => {
            downloadFile(data, "estado-cuenta.xlsx");
            modalMethods.closeModal();
            toast.success("Estado de cuenta generado exitosamente");
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        },
    });

    const onSubmit = async (data: AccountStatementsExcelSchema) => {
        const formatData = formatAccountStatementAdapter({
            token: await token,
            ...data
        });

        await mutateAsync(formatData);
    };


    return {
        control,
        modalMethods,
        handleSubmit: handleSubmit(onSubmit),
        isValid,
        setSearch,
        dataCustomers,
        isFetchingCustomers,
    };
};
