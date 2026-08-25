import { useMutation } from '@tanstack/react-query';
import { IRemoveRelatedBody } from 'modules/customer-registration/interface/response-customer-registration';
import { disabledRelatedJuridical } from 'modules/customer-registration/services/jurical-person.service';

export const useDisabledRelatedJuridical = () => {
	const { mutateAsync: onDisabledRelated } = useMutation({
		mutationFn: (body: IRemoveRelatedBody) => disabledRelatedJuridical(body)
	});

	return {
		onDisabledRelated
	};
};
