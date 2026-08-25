'use client';

import { FooterCancelRegisterCustomer } from '@ui/Atoms/FooterCancelRegisterCustomer';
import { CardPersonType } from '../../person-type/components/CardPersonType';
import { useSelectProductType } from './useSelectProductType';
import { useTypeProductStore } from '../store/useTypeProductStore';

export const SelectProductType = () => {
	const { control, handleSubmit, isValid, dataPersonSAF } =
		useSelectProductType();
	const initialTypeProduct = useTypeProductStore((state) => state.initialValues.typeProduct);

	return (
		<form onSubmit={handleSubmit}>
			<div className='flex flex-wrap justify-center gap-4 md:gap-8'>
				<CardPersonType
					name='typeProduct'
					personType={dataPersonSAF}
					control={control}
					type='product'
					initialValue={initialTypeProduct}
				/>
			</div>

			<FooterCancelRegisterCustomer
				className='mt-10 lg:mt-32'
				isValid={isValid}
			/>
		</form>
	);
};
