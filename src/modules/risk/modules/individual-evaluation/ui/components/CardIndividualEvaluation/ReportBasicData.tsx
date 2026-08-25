import { CalendarInputIcon } from '@global/icons/CalendarInputIcon';
import { BoxLabelInput } from 'modules/factoring/modules/credit-report/ui/components/BoxLabelInput';
import { QuantitativeScore } from '../QuantitativeScore';
import { IProcessClient } from '../../../interface/response/process-client.interface';

interface ReportBasicDataProps {
	data: IProcessClient;
}

export const ReportBasicData = ({ data }: ReportBasicDataProps) => {
	const {
		clientReportRuc,
		clientReportRucRepresentative,
		clientReportTopTen,
		clientReportScore,
		clientReportCoril,
		clientReportSentinel,
	} = data;

	return (
		<>
			<div className='bg-blue-300 text-white rounded-[10px] px-4 py-2.5 mt-4'>
				<h3 className='text-center font-bold text-lg'>
					BANCO DE CRÉDITO DEL PERU
				</h3>
			</div>
			<div className='w-full mt-4 flex flex-col gap-4 lg:flex-row'>
				<div className='bg-blue-300 p-5 grid grid-cols-1 rounded-[10px] w-full gap-x-3 gap-y-5 lg:w-3/4 md:grid-cols-2'>
					<BoxLabelInput
						variant='white'
						label='Gerente general:'
						value={clientReportRucRepresentative.data.name}
						spanClassName='w-1/5'
					/>
					<BoxLabelInput
						spanClassName='w-1/5'
						variant='white'
						label='Ranking - Top:'
						value={clientReportTopTen.data.ranking}
					/>
					<BoxLabelInput
						spanClassName='w-1/5'
						variant='white'
						label='Departamento:'
						value={clientReportRuc.data.department}
					/>
					<BoxLabelInput
						spanClassName='w-1/5'
						variant='white'
						label='Provincia:'
						value={clientReportRuc.data.province}
					/>
					<BoxLabelInput
						spanClassName='w-1/5'
						variant='white'
						label='Distrito:'
						value={clientReportRuc.data.district}
					/>
					<BoxLabelInput
						spanClassName='w-1/5'
						variant='white'
						label='Dirección:'
						value={clientReportRuc.data.address}
					/>
					<BoxLabelInput
						spanClassName='w-1/5'
						variant='white'
						label='Años de mercado:'
						value={`${clientReportScore.quantitativeYearsInMarket.toString()} años`}
					/>
					<BoxLabelInput
						spanClassName='w-1/5'
						variant='white'
						label='Sector:'
						value={clientReportScore.qualitativeEconomicSector}
					/>
					<BoxLabelInput
						spanClassName='w-1/5'
						variant='white'
						label='Tamaño empresa:'
						value={clientReportScore.qualitativeCompanySize}
					/>
					<BoxLabelInput
						spanClassName='w-1/5'
						variant='white'
						label='Pagos a Coril:'
						value={clientReportCoril.data.corilPayments}
					/>
				</div>
				<div className='w-full flex flex-col gap-4 p-5 bg-white text-blue-300 rounded-[10px] lg:w-1/4'>
					<h4 className='font-bold text-base'>Evaluación de riesgo</h4>
					<div className='flex items-center gap-2'>
						<CalendarInputIcon className='text-2xl text-blue-300' />
						<span className='text-blue-300'>
							{clientReportSentinel.data.result.processDate}
						</span>
					</div>
					<div className='bg-[#E8E9EF] font-medium rounded-[4px] text-3xl w-16 h-16 flex items-center justify-center shrink-0 mx-auto'>
						{clientReportScore.scoring}
					</div>
					<QuantitativeScore
						description='Puntaje Cuantitativo:'
						score={clientReportScore.quantitativeScore.toString()}
					/>
					<QuantitativeScore
						description='Puntaje Cualitativo:'
						score={clientReportScore.qualitativeScore.toString()}
					/>
				</div>
			</div>
		</>
	);
};
