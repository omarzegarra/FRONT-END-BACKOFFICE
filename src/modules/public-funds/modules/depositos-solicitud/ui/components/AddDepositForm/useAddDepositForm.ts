import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { queryClient } from "@global/providers";
import { useMutation } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { DEFAULT_VALUES_DEPOSIT_REQUEST, PLACEMENT_TYPE } from "modules/public-funds/const";
import { addDepositFormSchema, AddDepositFormSchema } from "../../../schema/add-deposit.schema";
import { useGetAccountBankOptions } from "../../../hooks/useGetAccountBankOptions";
import { IGetDataSubscriptionResponse, IInsertDepositBody } from "../../../interfaces/depositos-solicitud.interface";
import { useGetDepositFormOptions } from "./useGetDepositFormOptions";
import { useValidateOperationNumber } from "./useValidateOperationNumber";
import { useEffect, useState } from "react";
import { IPlacementType } from "modules/public-funds/interfaces/public-funds.interface";
import { insertarDepositFile, insertarDepositoColPropio, insertarDepositoColTercero } from "../../../services/depositos.service";
import { formatDepositAdapter } from "../../../adapter/depositos.adapter";
import { useParams } from "next/navigation";

interface Props {
    dataSubscription: IGetDataSubscriptionResponse;
    placementType: IPlacementType;
    onClose: () => void;
}

export const useAddDepositForm = ({ dataSubscription, placementType, onClose }: Props) => {
    const addDepositForm = useForm<AddDepositFormSchema>({
        defaultValues: {
            ...DEFAULT_VALUES_DEPOSIT_REQUEST,
            currency: getMonedaDesc(dataSubscription.importeSolicitud[1]),
        },
        mode: "all",
        resolver: yupResolver(addDepositFormSchema),
    });
    const {
        control,
        handleSubmit,
        watch,
        setValue,
        formState: { isValid, errors },
        trigger,
    } = addDepositForm;
    const { id: codRegistro } = useParams<{ id: string }>();

    const file = watch("file");
    const bankOption = watch("bankCode");
    const operationNumber = watch("operationNumber");

    const { accountBankOptions, isFetchinAccountBankOptions } = useGetAccountBankOptions();
    const { depositFormOptions, isFetchingDepositFormOptions } = useGetDepositFormOptions({ bankOption });
    const { validationOpeResponse, isLoadingValidation } = useValidateOperationNumber({ operationNumber });

    const setLoader = useLoaderStore((state) => state.setLoader);
    const user = useAuthStore((state) => state.user);

    useEffect(() => {
        if (validationOpeResponse && validationOpeResponse.cantOperaciones !== undefined) {
            setValue("cantOperation", validationOpeResponse.cantOperaciones, { shouldValidate: true });
            trigger("operationNumber")
        }
    }, [validationOpeResponse, setValue])

    const insertDepositMutation = useMutation({
        mutationFn: async (body: IInsertDepositBody) => {
            if (placementType === PLACEMENT_TYPE.propio) {
                return insertarDepositoColPropio(body);
            } else {
                return insertarDepositoColTercero(body);
            }
        },
    });

    const uploadFileMutation = useMutation({
        mutationFn: async (formData: FormData) => {
            return insertarDepositFile(formData);
        },
    });

    const onSubmit = async (data: AddDepositFormSchema) => {
        const formattedData = formatDepositAdapter(data);
        try {
            if (!file) {
                toast.error("Debe adjuntar un archivo antes de continuar");
                return;
            }

            if (isLoadingValidation) {
                toast.error("Esperando validación de número de operación...");
                return;
            }

            setLoader(true);

            const body: IInsertDepositBody = {
                ...formattedData,
                nombreUsuario: user || "",
                codigoSolicitud: codRegistro,
                extension: file.type.split("/")[1]
            };

            const depositResponse = await insertDepositMutation.mutateAsync(body);
            const depositoId = depositResponse?.data?.codigoDeposito;
            if (depositoId && file) {
                const formData = new FormData();
                formData.append("file", file);
                formData.append("codigoDeposito", String(depositoId));
                formData.append("codigoSolicitud", codRegistro)
                await uploadFileMutation.mutateAsync(formData);
            }

            toast.success("Depósito registrado correctamente");
            queryClient.invalidateQueries({ queryKey: ["getInvestmentInfo", { codRegistro }] });
            onClose();
        } catch (error: any) {
            toast.error(error?.message || "Error al registrar depósito");
        } finally {
            setLoader(false);
        }
    };

    const canSubmit = isValid && !isLoadingValidation && !!file;

    return {
        addDepositForm,
        canSubmit,
        accountBankOptions,
        isFetchinAccountBankOptions,
        depositFormOptions,
        isFetchingDepositFormOptions,
        control,
        errors,
        bankOption,
        handleSubmit: handleSubmit(onSubmit),
    };
}


const getMonedaDesc = (val: string) => {
    if (val == "1") {
        return "PEN";
    } else if (val == "2") {
        return "USD";
    } else {
        return "";
    }
}