import { useForm } from "react-hook-form";

interface Props {
	nextStep: () => void;
}

export const useFirstStep = ({ nextStep }: Props) => {
	const { control, handleSubmit } = useForm();

	const onSubmit = (data: any) => {
		console.log(data);
		nextStep();
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
	};
};
