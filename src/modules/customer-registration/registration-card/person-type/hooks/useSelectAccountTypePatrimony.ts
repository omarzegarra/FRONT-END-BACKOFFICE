import { useForm } from "react-hook-form";
import {
	typeAccountSchemaPatrimony,
	TypeAccountSchemaPatrimony,
} from "../schema/typeAccount.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTypeAccountPatrimonyStore } from "../store/useTypeAccountPatrimonyStore";
import { useRouter } from "next/navigation";

export const useSelectAccountTypePatrimony = () => {
	const setIsCompleted = useTypeAccountPatrimonyStore((state) => state.setIsCompleted);
	const initialValues = useTypeAccountPatrimonyStore((state) => state.initialValues);
	const setInitialValues = useTypeAccountPatrimonyStore(
		(state) => state.setInitialValues
	);

	const {
		control,
		formState: { isValid },
		handleSubmit,
	} = useForm<TypeAccountSchemaPatrimony>({
		defaultValues: initialValues,
		resolver: yupResolver(typeAccountSchemaPatrimony),
		mode: "onChange",
	});

	const router = useRouter();

	const onSubmit = (data: TypeAccountSchemaPatrimony) => {
		setInitialValues(data);
		setIsCompleted(true);
	};

	return {
		control,
		isValid,
		handleSubmit: handleSubmit(onSubmit),
	};
};
