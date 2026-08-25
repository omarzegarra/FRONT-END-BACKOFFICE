import { BoxLabelInput } from 'modules/factoring/modules/credit-report/ui/components/BoxLabelInput';
import { IProcessClient } from '../../../interface/response/process-client.interface';

interface ExtraDataBoxProps {
	data: IProcessClient;
}

export const ExtraDataBox = ({ data }: ExtraDataBoxProps) => {
	const { clientReportSentinel, clientReportScore } = data;

	return (
		<div className='bg-white rounded-xl p-6 mt-5'>
			<h4 className='text-lg font-bold text-blue-300'>
				Información central de riesgos
			</h4>
			<div className='grid grid-cols-1 xl:grid-cols-3 mt-5 gap-6'>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='RUC'
					value={clientReportSentinel.data.result.document}
					variant='blue'
				/>
				<BoxLabelInput
					className='xl:col-span-3'
					valueClassName='text-sm'
					spanClassName='xl:w-24'
					label='Razón Social'
					value={clientReportSentinel.data.result.businessName}
					variant='blue'
				/>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Inicio de actividades'
					value={clientReportSentinel.data.result.activityStartDate}
					variant='blue'
				/>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='CIUU'
					value={clientReportScore.ciiuDescription}
					variant='blue'
				/>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Fecha de reporte'
					value={clientReportSentinel.data.result.processDate}
					variant='blue'
				/>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Riesgo sentinel'
					value={clientReportScore.quantitativeSentinelScore}
					variant='blue'
				/>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Calificación sbs'
					value={clientReportScore.quantitativeSbsRating}
					variant='blue'
				/>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Deuda total'
					value={clientReportSentinel.data.result.totalDebt.toString()}
					variant='blue'
				/>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Protestos últimos 18 meses'
					value={clientReportSentinel.data.result.protestDebt.toString()}
					variant='blue'
				/>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Arreglos últimos 18 meses'
					value={clientReportScore.quantitativeArrangements}
					variant='blue'
				/>
				<div className='hidden xl:block' />
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Plazo de operación'
					value={`${clientReportScore.averageTerms} dias`}
					variant='blue'
				/>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Años de mercado'
					value={`${clientReportScore.quantitativeYearsInMarket} dias`}
					variant='blue'
				/>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Pagos al Coril'
					value={clientReportScore.quantitativeCorilPayments}
					variant='blue'
				/>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Calificación SBS'
					value={clientReportScore.quantitativeSbsRating}
					variant='blue'
				/>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Score sentinel'
					value={clientReportScore.quantitativeSentinelScore}
					variant='blue'
				/>
			</div>
			<h4 className='text-lg font-bold text-blue-300 mt-5'>Cualitativo</h4>
			<div className='grid grid-cols-1 xl:grid-cols-3 mt-5 gap-6'>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Tamaño empresa'
					value={clientReportScore.qualitativeCompanySize}
					variant='blue'
				/>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Grupo económico'
					value={clientReportScore.qualitativeEconomicGroup}
					variant='blue'
				/>
				<BoxLabelInput
					spanClassName='xl:w-24'
					valueClassName='text-sm'
					label='Opinión gerencia'
					value={clientReportScore.qualitativeManagementOpinion}
					variant='blue'
				/>
				<BoxLabelInput
					className='xl:col-span-3'
					valueClassName='text-sm'
					spanClassName='xl:w-24'
					label='Sector económico'
					value={clientReportScore.qualitativeEconomicSector}
					variant='blue'
				/>
			</div>
		</div>
	);
};
