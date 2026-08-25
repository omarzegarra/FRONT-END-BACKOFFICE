import { queryClient } from "@global/providers";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useMutation, useQuery } from "@tanstack/react-query";
import { formatAdapterCommentStatus } from "modules/values/modules/custody/adapter/format-comment-status.adapter";
import { CreateSchema } from "modules/values/modules/custody/schemas/create-comment.schema";
import { getCommentStatus } from "modules/values/modules/custody/services/value.service";
import { createComment } from "modules/values/services/custody.service";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export const useCommentsStatus = (codes: Record<string, number | string>, queryName: string) => {

	const userName = useAuthStore((state) => state.user);

	const {handleSubmit, control, watch, reset} = useForm<CreateSchema>({
		defaultValues: {
			comment: ''
		}
	});

	const watchComment = watch('comment');

	const commentStatusQuery = useQuery({
		queryKey: ['commentStatus'],
		queryFn: async () => {
			const { data } = await getCommentStatus({
				codEmpresa: +codes.companyCode,
				codCarta: +codes.letterCode,
				codValor: +codes.valueCode
			});

			return formatAdapterCommentStatus(data);
		},
	});

	const { mutateAsync:onCreateCommet, isPending:isPendingCreateComment } = useMutation({
		mutationKey: ['createComment'],
		mutationFn: async(data:CreateSchema ) => {
			return createComment({
				codCarta: codes.letterCode.toString(),
				codEmpresa: codes.companyCode.toString(),
				codValor: codes.valueCode.toString(),
				comentario: data.comment,
				usu: userName,
			})
		},
		onSuccess: (data) => {
			toast.success(data.message);
			reset({
				comment: ""
			})
			queryClient.invalidateQueries({
        queryKey: [queryName],
      });
		},
		onError: (error) => {
			toast.error(error.message);
		}
	})

	const onSubmit = async(data: CreateSchema) => {
		await onCreateCommet(data);

	}

	return {
		...commentStatusQuery,
		onSubmit,
		isPendingCreateComment,
		handleSubmit,
		control,
		watchComment
	};

};
