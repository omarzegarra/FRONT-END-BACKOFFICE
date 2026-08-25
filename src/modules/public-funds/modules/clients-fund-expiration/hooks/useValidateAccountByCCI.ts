import { useMutation } from "@tanstack/react-query"
import { useLoaderStore } from "@global/store/loader/useLoader";
import { getValidateAccountByCCI } from "../services/client-fundexp.service";
import { toast } from "react-toastify";
import { IClientAccountInfoResponse, IValidateAccountRequest } from "../interfaces/client-fundexp.interface";
import { AxiosError } from "axios";

// Tipa la forma de tu response de error
interface IApiErrorResponse {
    status: string;
    message: string;
    data: {
        valid: boolean;
        message: string;
        cci: string | null;
        holderName: string | null;
        bankName: string | null;
        bankId: string | null;
        accountNumber: string | null;
        currencyId: string | null;
        currencyName: string | null;
        accountTypeId: string | null;
        accountTypeName: string | null;
        documentType: string | null;
        documentNumber: string | null;
    };
    timestamp: string;
}

export const useValidateAccountByCCI = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: validateAccountByCCIAsync, data: accountValidate, reset: resetAccountValidate } = 
    useMutation<IClientAccountInfoResponse, AxiosError<IApiErrorResponse>, IValidateAccountRequest>({
        mutationFn: async (request: IValidateAccountRequest) => {
            setLoader(true);
            const response = await getValidateAccountByCCI(request);
            console.log("response.data", response.data)
            return response.data;
        },
        onSuccess: (data) => {
            toast.success("Cuenta consultada satisfactoriamente.");
        },
        onError: (error) => {
            console.log("error en prometheo: ", error)
            const isValid = error.response?.data?.data?.valid;
                        
            if (error.status === 400) {
                if (!isValid) toast.error("Cuenta no válida. (" + error.message + ")")
            } else {
                toast.error(error.message)
            }
                
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        validateAccountByCCIAsync,
        accountValidate,
        resetAccountValidate
    };
}
