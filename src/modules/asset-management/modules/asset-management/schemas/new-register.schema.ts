import * as yup from 'yup';

export const assetManagementSchema = yup.object().shape({
	productCode: yup.string().required('El código del producto es requerido'),
	subCode: yup.string().required('El sub-código es requerido'),
	assetCode: yup.string().required('El código del bien es requerido'),
	transactionCode: yup.string().required('El código de transacción es requerido'),
	ownerDocument: yup.string().required('El documento del propietario es requerido'),
	percentageOwnership: yup.string().required('El porcentaje de propiedad es requerido'),
	currencyType: yup.string().required('El tipo de moneda es requerido'),
	commercialValue: yup.string().required('El valor comercial es requerido'),
	address: yup.string().optional(),

	assetDetail: yup.string().optional(),
	assetDescription: yup.string().optional(),
	assetDepreciationValue: yup.string().optional(),
	assetRevaluationValue: yup.string().optional(),
	assetPlaca: yup.string().optional(),

	registryRecordCheck: yup.boolean().default(false),
	registryRecordFile: yup.mixed<File | null>().nullable().when("registryRecordCheck", {
		is: true,
		then: (s) => s.test("file-present", "Adjunta el archivo", (v) => v instanceof File).required("Adjunta el archivo"),
		otherwise: (s) => s.nullable(),
	}),

	appraisalCheck: yup.boolean().default(false),
	appraisalFile: yup.mixed<File | null>().nullable().when("appraisalCheck", {
		is: true,
		then: (s) => s.test("file-present", "Adjunta el archivo", (v) => v instanceof File).required("Adjunta el archivo"),
		otherwise: (s) => s.nullable(),
	}),

	accountingCertCheck: yup.boolean().default(false),
	accountingCertFile: yup.mixed<File | null>().nullable().when("accountingCertCheck", {
		is: true,
		then: (s) => s.test("file-present", "Adjunta el archivo", (v) => v instanceof File).required("Adjunta el archivo"),
		otherwise: (s) => s.nullable(),
	}),

	literalCopyCheck: yup.boolean().default(false),
	literalCopyFile: yup.mixed<File | null>().nullable().when("literalCopyCheck", {
		is: true,
		then: (s) => s.test("file-present", "Adjunta el archivo", (v) => v instanceof File).required("Adjunta el archivo"),
		otherwise: (s) => s.nullable(),
	}),

	polizaSeguroCheck: yup.boolean().default(false),
	polizaSeguroFile: yup.mixed<File | null>().nullable().when("polizaSeguroCheck", {
		is: true,
		then: (s) => s.test("file-present", "Adjunta el archivo", (v) => v instanceof File).required("Adjunta el archivo"),
		otherwise: (s) => s.nullable(),
	}),

	owners: yup.array().of(
		yup.object().shape({
			ownerCode: yup.string().required('El código del propietario es obligatorio'),
			fullName: yup.string(),
			documentNumber: yup.string(),
			percentage: yup.number().typeError('El porcentaje debe ser un número').positive('Debe ser mayor a 0').lessThan(101, 'Máximo permitido es 100').required('El porcentaje de propiedad es obligatorio'),
			ownerId: yup.number().optional()
		})
	),

	provincia: yup.string().optional(),
	departamento: yup.string().optional(),
	distrito: yup.string().optional(),
	ownerUbigeo: yup.string().optional(),
	fechaIngreso: yup.string().optional(),
	countryCode: yup.string().optional(),

	companyCode: yup.number().optional(),
	userCode: yup.string().optional()

});

export type AssetManagementSchemaType = yup.InferType<typeof assetManagementSchema>;