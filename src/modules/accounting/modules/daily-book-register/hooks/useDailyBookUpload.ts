import { useLoaderStore } from '@global/store/loader/useLoader';
import { useMutation } from '@tanstack/react-query';
import { IBookRequest } from 'modules/accounting/interfaces/request/book.request.interface';
import { useSelectStepAccounting } from 'modules/accounting/providers/SelectStepAccountingProvider';
import { generateDailyBook } from 'modules/accounting/services/books.service';
import { downloadFile } from '@global/utils/donwloadFile.util';
import { toast } from 'react-toastify';
import { formatLedgerAdapter } from '../../general-ledger-register/adapter/ledger.adapter';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { AccountingPlan, accountPlan } from 'modules/accounting/schemas/accounting-plan.schema';
import { yupResolver } from '@hookform/resolvers/yup';

export const useDailyBookUpload = () => {
	const { selectedStep } = useSelectStepAccounting<IBookRequest>();
	const setLoader = useLoaderStore((state) => state.setLoader);

	const { control,getValues, handleSubmit, formState: { isValid }, reset } = useForm<AccountingPlan>({
			mode: 'all',
			defaultValues: {
				hasChangeAccountingPlan: '0'
			},
			resolver: yupResolver(accountPlan)
		});

	const {
		mutateAsync: generateDailyBookMutation,
		isPending: isPendingGenerateDailyBook,
	} = useMutation({
		mutationFn: (body: FormData) => {
			setLoader(true);
			return generateDailyBook(body);
		},
		onSuccess: (data) => {
			const disposition = data.headers["content-disposition"];
      let filename = "libro-diario.zip";

      if (disposition) {
        const match = disposition.match(/filename="?([^"]+)"?/);
        if (match?.[1]) {
          filename = match[1];
        }
      }
      downloadFile(data.data, filename);
			toast.success('Libro Diario generado correctamente');
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	const onGenerateDailyBook = async (file: File) => {
		const data = formatLedgerAdapter(selectedStep, file, getValues('hasChangeAccountingPlan'));
		const body = new FormData();
		body.append('file', file);
		body.append(
			'data',
			new Blob([JSON.stringify(data)], {
				type: 'application/json',
			}),
		);

		await generateDailyBookMutation(body);
	};

	return {
		onGenerateDailyBook,
		control,
		isDisabled: !selectedStep || isPendingGenerateDailyBook,
	};
};
