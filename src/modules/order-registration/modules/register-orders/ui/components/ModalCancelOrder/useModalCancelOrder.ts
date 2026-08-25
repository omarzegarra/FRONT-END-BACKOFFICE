import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { anularOrdenV1, preconfirmarAnulacionV1 } from "../../../services/register-order.service";
import { IAnularOrdenRequest } from "../../../interfaces/register-orders.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useRegisterOrders } from "../../../provider/RegisterOrdersProvider";
import { useQueryParamsOrdersStore } from "../../../store/useQueryParamsOrdersStore";
import { useGetListMotivosAnulacion } from "../../../hooks/useGetListMotivosAnulacion";

interface CancelOrderFormValues {
  motivoAnulacionId: string;
}

// Migrado de POST /ordenes/anular-aprobacion (legacy) a PUT /ordenes/ordenes/{id}/anular (v1),
// 2026-07-30 — ver IAnularOrdenRequest. clientOrderId/originalClientOrderId ya no viajan acá
// (backend los resuelve solo, commit c6b2dc8, 2026-07-31).
//
// HU-5 (PYMS-1714 §3.4/§3.5, 2026-08-17): la vía de anulación (FIX o local) y las advertencias de
// mercado se resuelven 100% server-side según cómo nació la orden — ya no según el toggle global
// de la pantalla. Por eso el PREVIEW (preconfirmarAnulacionV1) se dispara siempre al abrir el
// modal, sin condicionarlo a isTransmissionActive, y el body de anular ya no manda
// transmisionActiva.
export const useModalCancelOrder = (isOpen: boolean, onClose: () => void) => {
  const setLoader = useLoaderStore((state) => state.setLoader);
  const { order } = useRegisterOrders();
  const queryClient = useQueryClient();

  const urlParams = useQueryParamsOrdersStore((state) => state.urlParams);
  const bodyRequest = useQueryParamsOrdersStore((state) => state.bodyRequest);

  const { motivosAnulacionList, isFetchingMotivosAnulacion } = useGetListMotivosAnulacion();

  const { data: preconfirmarAnulacion, isFetching: isFetchingAdvertencias } = useQuery({
    queryKey: ['preconfirmarAnulacion', order?.csec11],
    queryFn: async () => (await preconfirmarAnulacionV1(order.csec11)).data,
    enabled: isOpen && !!order?.csec11,
  });
  const advertencias = preconfirmarAnulacion?.advertencias ?? [];

  const { control, handleSubmit, watch, reset } = useForm<CancelOrderFormValues>({
    defaultValues: { motivoAnulacionId: "" },
    mode: "onChange",
  });
  const isMotivoSelected = !!watch("motivoAnulacionId");

  const { mutateAsync } = useMutation({
    mutationFn: (body: IAnularOrdenRequest) => {
      setLoader(true);
      return anularOrdenV1(order.csec11, body);
    },
    onSuccess: (data) => {
      toast.success(data.message);
      reset();
      onClose();
      queryClient.invalidateQueries({ queryKey: ['getListOrdersTotal', { urlParams, bodyRequest }], });
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    }
  });

  const onSubmit = handleSubmit(async (data) => {
    await mutateAsync({
      motivoAnulacionId: Number(data.motivoAnulacionId),
    });
  });

  return {
    control,
    onSubmit,
    motivosAnulacionList,
    isFetchingMotivosAnulacion,
    isMotivoSelected,
    advertencias,
    isFetchingAdvertencias,
  };
};
