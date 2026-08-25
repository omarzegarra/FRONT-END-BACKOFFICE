import { useForm } from 'react-hook-form';
import {
	preEvaluationSchema,
	PreEvaluationSchema,
} from '../../shemas/pre-evaluation.schema';
import { yupResolver } from '@hookform/resolvers/yup';

export const usePreEvaluationForm = () => {
	const { control, handleSubmit } = useForm<PreEvaluationSchema>({
		resolver: yupResolver(preEvaluationSchema),
	});

	const onSubmit = (data: PreEvaluationSchema) => {
		console.log(data);
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
	};
};
