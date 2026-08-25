import { AssetDocumentType, IPatrimonyItem } from "../interface/asset-management.interface";

export const getAssetDocuments = (asset: IPatrimonyItem | null) => {
	if (!asset) return [];

	const docs = [
		{ key: "partidaRegistralBase64", label: "Partida Registral", type: "partida-registral" },
		{ key: "tasacionBase64", label: "Tasación", type: "tasacion" },
		{ key: "certificadoContableBase64", label: "Certificado Contable", type: "certificado-contable" },
		{ key: "copiaLiteralBase64", label: "Copia Literal", type: "copia-literal" },
		{ key: "insurancePolicyBase64", label: "Póliza de Seguro", type: "insurance-policy" }
	];

	return docs
		.filter(({ key }) => !!asset[key as keyof IPatrimonyItem])
		.map(({ key, label, type }) => ({
			label,
			fileName: `${label}.pdf`,
			base64: asset[key as keyof IPatrimonyItem] as string,
			type: type as AssetDocumentType
		}));
};
