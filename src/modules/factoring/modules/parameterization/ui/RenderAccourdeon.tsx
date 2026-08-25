import { CustomItemParameterization } from './CustomItemParameterization/CustomItemParameterization';
import { ParameterizationAccordeon } from './ParameterizationAccordeon/ParameterizationAccordeon';

export const renderAccordeon = (node: any, index: number = 0) => {
	return (
		<ParameterizationAccordeon
			key={index}
			title={node.title}
			percentage={100}
			hasWeight
			weightPercentage={100}
			variant='primary'>
			{node.fields?.length > 0 && (
				<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
					{node.fields.map((field: any, i: number) => (
						<CustomItemParameterization
							key={i}
							label={field.label}
							firstColumn={field.firstColumn}
							secondColumn={field.secondColumn}
							thirdColumn={field?.thirdColumn ?? null}
						/>
					))}
				</div>
			)}

			{node.childs?.length > 0 && (
				<div className='pl-2md:pl-4'>
					{node.childs.map((child: any, j: number) =>
						renderAccordeon(child, j),
					)}
				</div>
			)}
		</ParameterizationAccordeon>
	);
};
