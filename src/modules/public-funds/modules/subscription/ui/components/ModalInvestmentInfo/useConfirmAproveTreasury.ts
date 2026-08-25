import { useMutation, useQueryClient } from "@tanstack/react-query";
import { aproveSubscriptionRequest, getAvailableQuotas } from "../../../services/subscription.service";
import { IActionSubscriptionBody } from "../../../interfaces/subscription-actions.interface";
import { useSubscriptionContext } from "../../../provider/SubscriptionFundProvider";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { STATUS_ACTIONS } from "modules/public-funds/const";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useFilterParamsSubscriptionFund } from "../../../store/useFilterParamsSubscriptionFund";
import { formatDateFormYYYYMMDD } from "@global/utils/formatDate";

interface IAvailableQuotasRequest {
    investmentFundCode: string;
    investmentDate: string;
}

const resolveInvestmentDate = (fechaInversion?: string, fechaRegistroIso?: string, fechaRegistro?: string) => {
    const dateCandidate = (
        (fechaInversion && fechaInversion !== "-" ? fechaInversion : undefined)
        || (fechaRegistroIso && fechaRegistroIso !== "-" ? fechaRegistroIso : undefined)
        || (fechaRegistro && fechaRegistro !== "-" ? fechaRegistro : undefined)
    )?.trim();

    if (!dateCandidate) return null;
    if (dateCandidate.includes("/")) return formatDateFormYYYYMMDD(dateCandidate);
    if (dateCandidate.includes("-")) return dateCandidate.split("T")[0];

    return null;
};

export const useConfirmAproveTreasury = (closeParent?: () => void) => {
    const setLoader = useLoaderStore(state => state.setLoader);
    const { investmentRequest, placementType } = useSubscriptionContext();
    const { user, code: userCode } = useAuthStore();
    const queryClient = useQueryClient();
    const urlParams = useFilterParamsSubscriptionFund((state) => state.urlParams);
    const bodyRequest = useFilterParamsSubscriptionFund((state) => state.bodyRequest);

    const availableQuotas = useMutation({
        mutationFn: async (data: IAvailableQuotasRequest) => {
            const { investmentFundCode, investmentDate } = data;
            return getAvailableQuotas(investmentFundCode, investmentDate);
        },
    });

    const updateAproveTreasury = useMutation({
        mutationFn: async (data: IActionSubscriptionBody) => {
            return aproveSubscriptionRequest(data);
        },
    });

    const handleConfirmAproveTreasury = async () => {
        try {
            setLoader(true);
            const formattedFechaInversion = resolveInvestmentDate(
                investmentRequest.fechaInversion,
                investmentRequest.fecsusiso,
                investmentRequest.fechaRegistro
            );

            if (formattedFechaInversion) {
                try {
                    const { data: { cuotasDisponibles, tipoOperacion } } = await availableQuotas.mutateAsync({
                        investmentDate: formattedFechaInversion,
                        investmentFundCode: investmentRequest.codFondo
                    });

                    if (tipoOperacion == "C" && Number(cuotasDisponibles) < Number(investmentRequest.cantCuotas)) {
                        toast.error("Debe devolver la solicitud por falta de disponibilidad de cuotas.", { autoClose: 2000 });
                        closeParent?.();
                        return;
                    }
                } catch {
                    // If quota validation fails, continue and let backend decide approval rules.
                }
            }

            const { data } = await updateAproveTreasury.mutateAsync({
                codReg: investmentRequest.codRegistro,
                estado: STATUS_ACTIONS.aprobadoTesoreria,
                usuario: user
            });

            if (data == "error") {
                toast.error("Error al aprobar la suscripción", { autoClose: 2000 })
                closeParent?.();
            } else {
                toast.success("La solicitud ha sido aprobada");
            }

            queryClient.invalidateQueries({ queryKey: ['getListSubscriptions', { urlParams, bodyRequest }, userCode, placementType], });
            queryClient.invalidateQueries({ queryKey: ['getInvestmentInfo', { codRegistro: investmentRequest.codRegistro, placementType }] })
        } catch {
            toast.error("No se pudo confirmar la suscripción.", { autoClose: 2000 });
            closeParent?.();
        } finally {
            setLoader(false);
        }
    }
    return {
        handleConfirmAproveTreasury
    }
}
