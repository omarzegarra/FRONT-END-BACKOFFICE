import { useAuthStore } from '@global/store/auth/useAuthStore';
import { yupResolver } from '@hookform/resolvers/yup';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCompanyPermission } from 'modules/values/hooks/useCompanyPermission';
import { useCustomers } from 'modules/values/hooks/useCustomers';
import { LetterInstructionMapper } from 'modules/values/interfaces/response/register-letter-instruction.interface';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { registerLetterInstructionSchema, RegisterLetterInstructionSchema } from '../../../schemas/letter-instruction.schema';
import { IBodyUpdateLetterInstruction } from 'modules/values/interfaces/request/register-letter-instruction.interface';
import { updateLetterInstruction } from 'modules/values/services/letter.service';
import { registerLetterInstructionFormat } from '../../../adapter/format-register-letter-instruction.adapter';

interface IEditLetterForm {
	data: LetterInstructionMapper;
	onClose: () => void;
}
export const useEditLetterModalForm = ({ data, onClose }: IEditLetterForm) => {

	const initialValues = {
		company: data?.companyCode.toString(),
		reference: data?.reference,
		customer: data?.clientCode.toString(),
		signedBy: data?.letterSignature
	};

	const [seachCustomer, setSeachCustomer] = useState("");
	const user = useAuthStore((state) => state.user);
	const queryClient = useQueryClient();

	const { control, handleSubmit, formState: { errors }, reset, watch, getValues } = useForm<RegisterLetterInstructionSchema>({
		criteriaMode: "all",
		resolver: yupResolver(registerLetterInstructionSchema),
	});

	useEffect(() => {
		if (data) {
			reset(initialValues);
			setSeachCustomer(data?.clientCode.toString());
		}
	}, [data]);

	const company = watch("company");

	const { dataCompanyPermission, isFetchingCompanyPermission } = useCompanyPermission();

	const { dataCustomers, isFetchingCustomers } = useCustomers(company, seachCustomer);

	const { mutateAsync, isPending } = useMutation({
		mutationKey: ["update-letter-instruction"],
		mutationFn: (body: IBodyUpdateLetterInstruction) =>
			updateLetterInstruction(body),
		onSuccess: (data) => {
			queryClient.invalidateQueries({ queryKey: ["edit-instruction"] });
			toast.success(data.message, {
				autoClose: 2000,
				position: "top-right"
			});
			onClose();
		},
		onError: (error) => {
			toast.success(error.message, {
				autoClose: 2000,
				position: "top-right"
			});
		}
	});

	const onSubmit = async (form: RegisterLetterInstructionSchema) => {
		const body = registerLetterInstructionFormat(form);

		await mutateAsync({
			...body,
			codCarta: data?.letterCode,
			usuario: user
		});

		reset();
	};


	return {
		control,
		handleSubmit,
		onSubmit,
		dataCompanyPermission,
		isFetchingCompanyPermission,
		dataCustomers,
		isFetchingCustomers,
		seachCustomer,
		setSeachCustomer,
		errors,
		isPending
	};
};
