import * as yup from 'yup';

export const investorProfileSchema = yup.object().shape({
	investmentPercentage: yup.string().required('Campo requerido'),
	assetLiquidity: yup.string().required('Campo requerido'),
	dependsOnInvestments: yup.string().required('Campo requerido'),
	investmentExpectations: yup.string().required('Campo requerido'),
	hasFinanceDepartment: yup.string().required('Campo requerido'),
	hasInvestmentExperience: yup.string().required('Campo requerido'),
	investmentHorizon: yup.string().required('Campo requerido'),
	crisisResponse: yup.string().required('Campo requerido'),
	riskPreference: yup.string().required('Campo requerido')
});

export type InvestmentEvaluationSchema = yup.InferType<typeof investorProfileSchema>;