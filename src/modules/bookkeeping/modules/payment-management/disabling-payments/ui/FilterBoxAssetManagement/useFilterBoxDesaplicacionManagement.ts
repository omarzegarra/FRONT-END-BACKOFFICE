import { useForm } from "react-hook-form";
import { filterDesaplicacionSchema, FilterDesaplicacionSchema } from "../../schemas/filter-desaplicacion.schema";
import { useQueryParamsDesaplicacionStore } from "../../store/useQueryParamsDesaplicacionStore";
import { yupResolver } from "@hookform/resolvers/yup";

export const useFilterBoxDesaplicacionManagement = () => {
  const setBodyRequest = useQueryParamsDesaplicacionStore((state) => state.setBodyRequest);
  const setPagination = useQueryParamsDesaplicacionStore((state) => state.setPagination);
  const resetState = useQueryParamsDesaplicacionStore((state) => state.resetState);

  const onSubmit = (data: FilterDesaplicacionSchema) => {
    setBodyRequest({
      numeroFactura: data.numeroFactura?.trim() ?? "",
      numeroOperacion: data.numeroOperacion?.trim() ?? "",
      nombreCliente: data.nombreCliente?.trim() ?? "",
      libreria: data.libreria?.trim() ?? "",
      estadoPago: data.estadoPago ?? "TODAS",
    });
    setPagination(1, 20);
  };

  const {
    control,
    formState: { isValid },
    handleSubmit,
    reset,
  } = useForm<FilterDesaplicacionSchema>({
    resolver: yupResolver(filterDesaplicacionSchema),
    defaultValues: {
      numeroFactura: "",
      numeroOperacion: "",
      nombreCliente: "",
      libreria: "",
      estadoPago: "TODAS",
    },
    mode: "onChange",
  });

  const handleClean = () => {
    reset();
    resetState();
  };

  return {
    control,
    isValid,
    handleSubmit: handleSubmit(onSubmit),
    handleClean,
  };
};