import { useForm } from "react-hook-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import { createSelectAdapter } from "@global/adapters/create-select-adapter";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { queryClient } from "@global/providers";
import { useCambioFuncionario } from "../../provider/CambioFuncionarioProvider";
import { useCambioFuncionarioStore } from "../../store/useCambioFuncionarioStore";
import {
  confirmarCambioFuncionario,
  solicitarCambioFuncionario,
} from "../../services/cambio-funcionario.service";
import { getListAuthorized } from "modules/customer-registration/services/customer-registration.service";

interface ModalFormValues {
  funcionario: string;
}

const formatFuncionariosAdapter = createSelectAdapter(
  "desFuncionario",
  "codFuncionario"
);

export const useModalCambioFuncionario = () => {
  const {
    selectedClients,
    setModalStep,
    closeModal,
    setSolicitarData,
    resetSelectedClients,
  } = useCambioFuncionario();

  const bodyRequest = useCambioFuncionarioStore((state) => state.bodyRequest);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const [otp, setOtp] = useState("");
  const [countdown, setCountdown] = useState(60);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const { control, handleSubmit, watch, reset } = useForm<ModalFormValues>({
    defaultValues: { funcionario: "" },
  });

  const watchFuncionario = watch("funcionario");

  const { data: dataFuncionarios = [], isFetching: isFetchingFuncionarios } =
    useQuery({
      queryKey: ["funcionarios-cambio", bodyRequest.codemp],
      queryFn: async () => {
        if (!bodyRequest.codemp) return [];
        const response = await getListAuthorized(String(bodyRequest.codemp));
        return formatFuncionariosAdapter(response.data);
      },
      enabled: !!bodyRequest.codemp,
    });

  const startCountdown = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCountdown(60);
    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const { mutate: solicitar, isPending: isSolicitando } = useMutation({
    mutationFn: (data: ModalFormValues) => {
      setLoader(true);
      return solicitarCambioFuncionario({
        codemp: bodyRequest.codemp!,
        codigoNuevoFuncionario: +data.funcionario,
        codigosCorporativo: selectedClients.map((c) => c.codigoCorporativo),
      });
    },
    onSuccess: (response) => {
      setSolicitarData({
        correo: response.data.correo,
        cantidadClientes: response.data.cantidadClientes,
      });
      setOtp("");
      setModalStep("otp");
      startCountdown();
    },
    onError: (error: Error) => {
      toast.error(error.message || "Error al solicitar el cambio de funcionario");
    },
    onSettled: () => setLoader(false),
  });

  const { mutate: confirmar, isPending: isConfirmando } = useMutation({
    mutationFn: () => {
      setLoader(true);
      return confirmarCambioFuncionario({
        codemp: bodyRequest.codemp!,
        codigoOtp: otp,
      });
    },
    onSuccess: () => {
      if (timerRef.current) clearInterval(timerRef.current);
      setModalStep("success");
      resetSelectedClients();
      queryClient.invalidateQueries({ queryKey: ["cambio-funcionario-clientes"] });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Código OTP inválido o expirado");
    },
    onSettled: () => setLoader(false),
  });

  const handleClose = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    reset();
    setOtp("");
    closeModal();
  };

  const onSolicitar = (data: ModalFormValues) => solicitar(data);

  const onConfirmar = () => confirmar();

  return {
    control,
    handleSubmit,
    onSolicitar,
    onConfirmar,
    otp,
    setOtp,
    countdown,
    isSolicitando,
    isConfirmando,
    dataFuncionarios,
    isFetchingFuncionarios,
    watchFuncionario,
    handleClose,
  };
};
