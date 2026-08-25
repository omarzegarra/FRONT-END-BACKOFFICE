import { useForm } from "react-hook-form";
import { nuevaCuentaMaestraSchema, NuevaCuentaMaestraSchema } from "../../schema/plan-contable-maestro.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useQueryClient } from "@tanstack/react-query";
import { createCuentaMaestra, updateCuentaMaestra } from "../../service/plan-contable-maestro.service";
import { showCustomToast } from "modules/public-funds/modules/simulator/atoms/CustomToast";
import { useEffect, useRef } from "react";
import { MODAL_NUEVA_CUENTA_DEFAULT, TIPO_CUENTA } from "../../const";

export const useModalNuevaCuenta = (onClose?: () => void, assetToEdit?: any, open?: boolean) => {

	const { control, handleSubmit, formState: { isValid }, watch, setValue, reset } = useForm<NuevaCuentaMaestraSchema>({
		resolver: yupResolver(nuevaCuentaMaestraSchema),
		mode: "onChange",
		defaultValues: {
			...MODAL_NUEVA_CUENTA_DEFAULT
		},
	});

	const setLoader = useLoaderStore((state) => state.setLoader);
	const queryClient = useQueryClient();

	const inicializadoPorElementoRef = useRef(false);

	useEffect(() => {
		if (!open) {
			reset();
			return;
		}

		if (!assetToEdit) {
			reset({
				...MODAL_NUEVA_CUENTA_DEFAULT
			});
			return;
		}

		const cuenta = String(assetToEdit.cuenta?? "").replace(/\D/g, "").padEnd(10, "0");

		reset({
			elemento: cuenta.slice(0, 1),
			rubroCta: cuenta.slice(1, 2),
			subCuenta: cuenta.slice(2, 4),
			divisionaria: cuenta.slice(4, 6),
			subDivisionaria: cuenta.slice(6, 8),
			as400: cuenta.slice(8, 10),
			nombreCuenta: assetToEdit.nombreCuenta?.trim()?? "",
			tipoCuentaNueva: assetToEdit.tipoCuenta?? ""
		});
	}, [ assetToEdit, open, reset ]);

	const onSubmit = async (data: NuevaCuentaMaestraSchema) => {
		try {
			setLoader(true);

			if (assetToEdit?.id) {
				await updateCuentaMaestra(assetToEdit.id, {
					nombreCuenta: data.nombreCuenta.trim(),
					tipoCuenta: data.tipoCuentaNueva
				});

				queryClient.invalidateQueries({
					queryKey: ["get-cuentas-maestras"],
					exact: false
				});

				showCustomToast({
					titulo: "ACTUALIZADO",
					mensaje: "Cuenta maestra actualizada correctamente",
					tipo: "success"
				});

				reset();
				onClose?.();
				return;
			}

			const payload = {
				rubro: Number(data.elemento),
				cuenta: Number(data.rubroCta),
				scta: Number(data.subCuenta),
				auxl: Number(data.divisionaria),
				subaux: Number(data.subDivisionaria),
				subau1: Number(data.as400),
				nombreCuenta: data.nombreCuenta.trim(),
				tipoCuenta: data.tipoCuentaNueva,
			};

			await createCuentaMaestra(payload);

			queryClient.invalidateQueries({
				queryKey: ["get-cuentas-maestras"],
				exact: false,
			});

			showCustomToast({
				titulo: "GUARDADO",
				mensaje: "Cuenta maestra registrada correctamente",
				tipo: "success",
			});

			reset();
			onClose?.();
		} catch (error: any) {
			const mensaje =
				error?.response?.data?.message ??
				error?.message ??
				"No se pudo registrar la cuenta maestra";

			showCustomToast({
				titulo: "ERROR",
				mensaje,
				tipo: "error",
			});
		} finally {
			setLoader(false);
		}
	};

	useEffect(() => {
		if (!open || assetToEdit) return;

		if (inicializadoPorElementoRef.current) return;

		setValue("elemento", "0", { shouldDirty: true, shouldValidate: true });
		setValue("rubroCta", "0", { shouldDirty: true, shouldValidate: true });
		setValue("subCuenta", "0", { shouldDirty: true, shouldValidate: true });
		setValue("divisionaria", "0", { shouldDirty: true, shouldValidate: true });
		setValue("subDivisionaria", "00", { shouldDirty: true, shouldValidate: true });
		setValue("as400", "0000", { shouldDirty: true, shouldValidate: true });

		inicializadoPorElementoRef.current = true;
	}, [ open, assetToEdit, setValue]);

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		isValid,
		watch,
		setValue,
		tipoCuentaList: TIPO_CUENTA
	};
};