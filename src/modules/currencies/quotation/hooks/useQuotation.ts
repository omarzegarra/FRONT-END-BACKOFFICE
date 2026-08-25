import { useModal } from "@global/hooks/useModal";
import { useForm } from "react-hook-form";
import { quotationSchema, QuotationSchema } from "../schemas/quotation.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { Option } from "@ui/Atoms/ExtendableSelect/ExtendableSelect";

export const useQuotation = () => {
	const [options, setOptions] = useState<Option[]>([
		{ value: '1', label: 'Opción 1' },
		{ value: '2', label: 'Opción 2' },
	]);

	const { control, setValue, watch, formState: { isValid }, handleSubmit } = useForm<QuotationSchema>({
		defaultValues: {
			provider: '',
			buy: 0,
			sell: 0,
			adjustmentSell: 0,
			adjustmentBuy: 0,
		},
		resolver: yupResolver(quotationSchema),
	});

	const modalMethods = useModal();
	const provider = watch('provider');
	const adjustmentBuy = watch('adjustmentBuy');
	const adjustmentSell = watch('adjustmentSell');

	useEffect(() => {
		setValue('buy', 0);
		setValue('sell', 0);
		setValue('adjustmentBuy', 0);
		setValue('adjustmentSell', 0);
	}, [provider]);

	const handleAddOption = (newOption: Option) => {
		setOptions((prev) => [...prev, newOption]);
	};

	const onSubmit = (data: QuotationSchema) => {
		console.log({ data });
	};

	return {
		control,
		setValue,
		provider,
		adjustmentSell,
		adjustmentBuy,
		disabled: !isValid,
		handleSubmit: handleSubmit(onSubmit),
		modalMethods,
		options,
		handleAddOption
	};
};
