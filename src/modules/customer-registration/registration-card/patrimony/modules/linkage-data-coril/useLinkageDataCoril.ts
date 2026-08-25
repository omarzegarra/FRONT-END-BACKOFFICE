import { useForm } from "react-hook-form";
import { linkageDataCorilSchema, LinkageDataCorilSchema } from "./schema/linkage-data-coril.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useLinkageCorilStore } from "./store/useLinkageCorilStore";

export const useLinkageDataCoril = () => {
	const initialValues = useLinkageCorilStore((state) => state.initialValues);
	const setIsCompleted = useLinkageCorilStore((state) => state.setIsCompleted);
	const setInitialValues = useLinkageCorilStore((state) => state.setInitialValues);

	const { control, handleSubmit, formState: { errors, isValid } } = useForm<LinkageDataCorilSchema>({
		mode: "onChange",
		resolver: yupResolver(linkageDataCorilSchema),
		defaultValues: initialValues
	});

	const onSubmit = (data: LinkageDataCorilSchema) => {
		console.log(data);
		setIsCompleted(true);
		setInitialValues(data);
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		errors,
		isValid
	};
};
