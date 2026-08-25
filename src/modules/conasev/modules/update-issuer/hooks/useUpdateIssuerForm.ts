import { useRowSelect } from "@global/providers/RowSelectProvider";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { UpdateAddressUbigeoSchema, updateAddressUbigeoSchema } from "../schemas/update-address-ubigeo";
import { useMutation } from "@tanstack/react-query";
import { UpdateAddressUbigeoBody } from "../interfaces/request/address-ubigeo-request.interface";
import { updateAddress } from "../services/address-ubigeo.service";
import { formatUpdateAddressUbigeo } from "../adapter/format-update-address-ubigeo.adapter";
import { toast } from "react-toastify";

export const useUpdateIssuerForm = (nextStep: () => void) => {
	const { control, handleSubmit, reset, formState: { errors } } = useForm<UpdateAddressUbigeoSchema>({
		defaultValues: {
			issuerCode: "",
			address: "",
			ubigeo: "",
		},
		resolver: yupResolver(updateAddressUbigeoSchema)
	});

	const { selectRow, resetSelectRow } = useRowSelect();

	const { mutateAsync, isPending } = useMutation({
		mutationFn: (data: UpdateAddressUbigeoBody) => updateAddress(data),
		onSuccess: () => {
			nextStep();
			resetSelectRow();
		},
		onError: () => {
			toast.error("Error al editar la dirección, por favor ingrese un ubigeo valido");
		}
	});

	useEffect(() => {
		reset(selectRow[0]);
	}, [selectRow, reset]);

	const onSubmit = async (data: UpdateAddressUbigeoSchema) => {
		const body = formatUpdateAddressUbigeo(data);
		await mutateAsync(body);
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		isPending,
		errors,
	};
};
