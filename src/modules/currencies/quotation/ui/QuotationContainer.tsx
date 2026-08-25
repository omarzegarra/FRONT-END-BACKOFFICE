'use client';

import { useQuotation } from '../hooks/useQuotation';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { BoxAdjustment } from './BoxAdjustment';
import { ModalQuotation } from './ModalQuotation';
import { ExtendableSelect } from '@ui/Atoms/ExtendableSelect/ExtendableSelect';

export const QuotationContainer = () => {
	const {
		control,
		setValue,
		adjustmentBuy,
		adjustmentSell,
		provider,
		disabled,
		handleSubmit,
		modalMethods,
		handleAddOption,
		options,
	} = useQuotation();

	return (
		<section className='w-full mx-auto min-h-[calc(100vh-20rem)] bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-8'>
			<div className='max-w-lg w-full mx-auto space-y-4'>
				<h1 className='text-2xl font-medium text-center'>
					Tipo de Cambio proveedor
				</h1>

				<form
					className='w-full space-y-6'
					onSubmit={handleSubmit}>
					<ExtendableSelect
						name='provider'
						variant='secondary'
						control={control}
						label='Proveedor'
						options={options}
						width='100%'
						onAddOption={handleAddOption}
						setValue={setValue}
					/>

					<ModalQuotation
						onClose={modalMethods.closeModal}
						open={modalMethods.open}
						onSubmit={handleSubmit}
					/>

					{provider && (
						<>
							<div className='flex flex-col items-center gap-6'>
								<div className='bg-blue-100 w-full py-2 text-center rounded-md font-medium'>
									USD/PE
								</div>

								<div className='space-y-3 w-full'>
									<div className='grid grid-cols-1 md:grid-cols-2 gap-4 w-full'>
										<CustomInput
											name='buy'
											control={control}
											variant='secondary'
											label='Compra'
											type='number'
											width='100%'
										/>

										<CustomInput
											name='sell'
											control={control}
											label='Venta'
											variant='secondary'
											type='number'
											width='100%'
										/>

										<CustomInput
											name='adjustmentBuy'
											control={control}
											variant='secondary'
											label='Ajuste de compra'
											type='number'
											width='100%'
										/>

										<CustomInput
											name='adjustmentSell'
											control={control}
											variant='secondary'
											label='Ajuste de venta'
											type='number'
											width='100%'
										/>
									</div>

									<div className='bg-gray-100 w-full py-2 text-center rounded-md'>
										Último ajuste: 04/06/2025 | 14:05:08
									</div>
								</div>

								{adjustmentBuy !== 0 && adjustmentSell !== 0 && (
									<>
										<div className='bg-gray-200 w-full h-[1px]'></div>

										<div className='flex flex-col gap-4 w-full'>
											<h3 className='text-xl font-medium'>Valores Ajustados</h3>

											<div className='space-y-3 w-full'>
												<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
													<BoxAdjustment
														label='Compra ajustada'
														adjustmentBuy={adjustmentBuy}
													/>

													<BoxAdjustment
														label='Venta ajustada'
														adjustmentBuy={adjustmentSell}
													/>
												</div>

												<div className='bg-gray-100 w-full py-2 text-center rounded-md'>
													Último ajuste: 04/06/2025 | 14:05:08
												</div>
											</div>
										</div>
									</>
								)}
							</div>

							<CustomButton
								className='w-full'
								disabled={disabled}
								type='button'
								onClick={modalMethods.openModal}>
								Enviar
							</CustomButton>
						</>
					)}
				</form>
			</div>
		</section>
	);
};
