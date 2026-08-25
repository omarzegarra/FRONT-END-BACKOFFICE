'use client';

import { useModal } from '@global/hooks/useModal';
import { FilterBoxUpdateIssuer } from './filterbox-update-issuer/FilterBoxUpdateIssuer';
import { ModalUpdateIssuer } from './modal-update-issuer/ModalUpdateIssuer';
import { TableAdressUbigeo } from './table-update-issuer/TableAdressUbigeo';
import { RowSelectProvider } from '@global/providers/RowSelectProvider';
export const UpdateIssuerContainer = () => {
	const { closeModal, open, openModal } = useModal();

	return (
		<RowSelectProvider>
			<div className='w-full min-h-dvh space-y-4'>
				<ModalUpdateIssuer
					isOpen={open}
					onClose={closeModal}
				/>

				<FilterBoxUpdateIssuer openModal={openModal} />
				<TableAdressUbigeo />
			</div>
		</RowSelectProvider>
	);
};
