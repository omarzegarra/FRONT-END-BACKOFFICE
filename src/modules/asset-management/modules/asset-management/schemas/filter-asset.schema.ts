import * as yup from "yup";

export const filterAssetSchema = yup.object().shape({
	company: yup.string(),
});

export type FilterAssetSchema = yup.InferType<typeof filterAssetSchema>;