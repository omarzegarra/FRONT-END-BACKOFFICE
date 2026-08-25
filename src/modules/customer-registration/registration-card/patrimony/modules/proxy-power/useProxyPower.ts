import { useForm } from "react-hook-form";
import { proxyPowerSchema, ProxyPowerSchema } from "./schema/power-proxy.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useProxyPowerStore } from "./store/useProxyPowerStore";

export const useProxyPower = () => {
	const initialValues = useProxyPowerStore((state) => state.initialValues);
	const setIsCompleted = useProxyPowerStore((state) => state.setIsCompleted);
	const setInitialValues = useProxyPowerStore((state) => state.setInitialValues);


	const { control, handleSubmit, formState: { isValid, errors } } = useForm<ProxyPowerSchema>({
		mode: 'onChange',
		resolver: yupResolver(proxyPowerSchema),
		defaultValues: initialValues
	});

	const onSubmit = (data: ProxyPowerSchema) => {
		console.log(data);
		setInitialValues(data);
		setIsCompleted(true);
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		isValid,
		errors
	};
};
