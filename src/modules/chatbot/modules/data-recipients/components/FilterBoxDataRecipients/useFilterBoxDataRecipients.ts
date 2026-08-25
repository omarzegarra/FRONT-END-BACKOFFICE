import { useForm } from "react-hook-form";
import { dataRecipientsSchema, DataRecipientsSchema } from "../../schemas/data-recipients.const";
import { yupResolver } from "@hookform/resolvers/yup";

export const useFilterBoxDataRecipients = () => {
	const { control, handleSubmit, formState: { isValid } } = useForm<DataRecipientsSchema>({
		resolver: yupResolver(dataRecipientsSchema),
		defaultValues: {
			phoneNumber: '',
			clientName: '',
			documentType: '',
			documentNumber: ''
		},
	});

	const onSubmit = (data: DataRecipientsSchema) => {
		console.log(data);
	};

	return {
		control,
		isValid,
		handleSubmit: handleSubmit(onSubmit),
	};
};
