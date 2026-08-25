'use client';

import { AddSquareIcon, ArrowDownIcon, TrashIcon } from '@global/icons';
import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Typography,
} from '@mui/material';
import { ButtonActions } from 'modules/customer-registration/shared/ButtonActions';
import { HeaderStaticSteps } from 'modules/customer-registration/shared/HeaderStaticSteps';
import { BodyAccordionProxiesPatrimony } from './BodyAccordionProxiesPatrimony';
import { useProxyPatrimonyData } from './useProxyPatrimonyData';
import { FormProvider } from 'react-hook-form';

export const ProxiesClientDataContainer = () => {
	const {
		addProxy,
		fields,
		handleChangeOpenIndex,
		handleSubmit,
		removeProxy,
		openIndex,
		formMethods,
		professionsData,
		dataDocuments,
		genresData,
		statusCivilData,
	} = useProxyPatrimonyData();

	return (
		<FormProvider {...formMethods}>
			<HeaderStaticSteps title='Apoderados del Cliente' />

			<form
				className='w-full flex flex-1 gap-4 items-center justify-between flex-col'
				onSubmit={handleSubmit}>
				{fields.map((form, index) => {
					return (
						<Accordion
							key={index}
							expanded={openIndex === index}
							onChange={() => handleChangeOpenIndex(index)}
							className='shadow-none w-full'>
							<AccordionSummary
								expandIcon={<ArrowDownIcon />}
								sx={{ flexDirection: 'row-reverse' }}
								className='bg-[#E7F0FF]'>
								<div className='flex items-center justify-between w-full ml-2'>
									<Typography>Representante Legal {index + 1}</Typography>
									{index !== 0 && (
										<div onClick={() => removeProxy(index)}>
											<TrashIcon />
										</div>
									)}
								</div>
							</AccordionSummary>
							<AccordionDetails>
								<BodyAccordionProxiesPatrimony
									errors={formMethods.formState.errors}
									documentsTypes={dataDocuments}
									control={formMethods.control}
									professions={professionsData}
									statusCivil={statusCivilData}
									genres={genresData}
									index={index}
								/>
							</AccordionDetails>
						</Accordion>
					);
				})}
				<footer className='w-full grid lg:grid-cols-3 gap-4'>
					<div className='flex items-center justify-center lg:items-start lg:justify-start'>
						<button
							className='bg-[#2C6CB4] disabled:bg-[#2C6CB4]/40 text-white w-full sm:w-[250px] h-14 rounded-xl flex items-center gap-2 justify-center'
							type='button'
							onClick={addProxy}>
							<AddSquareIcon className='size-5' />
							Agregar cuenta
						</button>
					</div>
					<ButtonActions disabled={!formMethods.formState.isValid} />
				</footer>
			</form>
		</FormProvider>
	);
};
