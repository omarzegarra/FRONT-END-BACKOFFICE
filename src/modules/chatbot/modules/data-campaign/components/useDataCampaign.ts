import { useForm } from "react-hook-form";
import { dataCampaignSchema, DataCampaignSchema } from "../schemas/data-campaign.schema";
import { yupResolver } from "@hookform/resolvers/yup";

export const useDataCampaign = () => {
	const { control, handleSubmit, formState: { isValid } } = useForm<DataCampaignSchema>({
		defaultValues: {
			title: '',
			content: '',
			email: false,
			phone: false
		},
		resolver: yupResolver(dataCampaignSchema),
	});

	const onSubmit = (data: DataCampaignSchema) => {
		console.log(data);
	};


	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		isValid
	};
};
