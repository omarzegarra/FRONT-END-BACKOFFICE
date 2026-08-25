import { useForm } from "react-hook-form";

interface Props {
	onClose: () => void;
}

export const useSecondStep = ({ onClose }: Props) => {
	const { control, handleSubmit } = useForm();

	const onSubmit = (data: any) => {
		console.log(data);
		onClose();
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
	};
};
