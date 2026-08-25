import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { FormatSevenSchema, formatSevenSchema } from '../schemas/format-07.schema';
import { useMutation } from '@tanstack/react-query';
import { generateSMV } from '../services/format-07.service';
import { toast } from 'react-toastify';
import { formatGenerateSMVAdapter } from '../adapters/format-generate-smv.adapter';
import { downloadFile } from '@global/utils/donwloadFile.util';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { useState } from 'react';
import { generateFileName } from '../util/generateFileName';

export const useGenerateSMV = (reset: () => void) => {
	const {
		control,
		handleSubmit,
		formState: { isValid },
		watch
	} = useForm({
		mode: 'onChange',
		resolver: yupResolver(formatSevenSchema),
		defaultValues: {
			month: '',
			periodicity: '',
			year: '',
		}
	});

	const periodicityWatch = watch('periodicity');
	const [fileName, SetFileName] = useState("");

	const setLoader = useLoaderStore((state) => state.setLoader);

	const { mutateAsync, isPending } = useMutation({
		mutationFn: (body: FormData) => {
			setLoader(true);
			return generateSMV(body);
		},
		onSuccess: (data) => {
			toast.success('SMV generado correctamente');
			downloadFile(data, fileName);
		},
		onError: () => {
			toast.error("Se ha producido un error interno. Por favor, contacte al equipo de soporte técnico.");
		},
		onSettled: () => {
			setLoader(false);
			reset();
			SetFileName('');
		}
	});

	const onSubmit = async (data: FormatSevenSchema, files: File[]) => {
		const formatData = formatGenerateSMVAdapter(data);
		const fileName = generateFileName(formatData);
		SetFileName(fileName);

		const body = new FormData();
		body.append('file', files[0]);
		body.append('data', new Blob([JSON.stringify(formatData)], {
			type: "application/json",
		}));

		await mutateAsync(body);
	};

	return {
		control,
		handleSubmit,
		onSubmit,
		isValid: !isValid || isPending,
		periodicityWatch,
	};
};
