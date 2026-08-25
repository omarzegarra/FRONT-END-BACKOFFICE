import { useForm } from 'react-hook-form';

export const useFilterBoxCustomerProfiling = () => {
	const { control, handleSubmit } = useForm();

	const onSubmit = (data: any) => {
		console.log(data);
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
	};
};
