import { useLoaderStore } from '@global/store/loader/useLoader';
import { yupResolver } from '@hookform/resolvers/yup';
import { useMutation } from '@tanstack/react-query';
import { formatBookAdapter } from 'modules/accounting/adapter/book.adapter';
import { BOOKS_REGISTER_FIELDS } from 'modules/accounting/const/fields.const';
import { IBookRequest } from 'modules/accounting/interfaces/request/book.request.interface';
import { useSelectStepAccounting } from 'modules/accounting/providers/SelectStepAccountingProvider';
import { bookSchema, BookSchema } from 'modules/accounting/schemas/book.schema';
import { exportDailyBook } from 'modules/accounting/services/books.service';
import { downloadFile } from '@global/utils/donwloadFile.util';
import { useCompanyPermission } from 'modules/values/hooks/useCompanyPermission';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

export const useDailyBook = () => {
	const { control, handleSubmit, formState: { isValid }, reset } = useForm<BookSchema>({
		mode: 'all',
		defaultValues: {
			year: null,
			month: null,
			company: [],
		},
		resolver: yupResolver(bookSchema)
	});

	const { dataCompanyPermission } = useCompanyPermission("accounting");
	const { handleSelectStep } = useSelectStepAccounting<IBookRequest>();
	const setLoader = useLoaderStore((state) => state.setLoader);

	const { mutateAsync, isPending } = useMutation({
		mutationFn: (data: IBookRequest) => {
			setLoader(true);
			return exportDailyBook(data);
		},
		onSuccess: (data) => {
			downloadFile(data, 'libro-diario.zip');
			toast.success('Libro Diario exportado correctamente');
			// reset();
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const onSubmit = async (data: BookSchema) => {
		console.log("FORMULARIO", data);
		const body = formatBookAdapter(data);
		handleSelectStep(body);
		await mutateAsync(body);
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		isDisabled: !isValid || isPending,
		dataCompanyPermission,
		fields: BOOKS_REGISTER_FIELDS
	};
};
