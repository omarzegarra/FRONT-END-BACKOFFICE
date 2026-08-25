import { ISignatoryCorpBase, ISignatoryCorpFormat } from "../interfaces/signature-corp-response.interface";
import { ContractResponse, ContractResponseFormat } from "../interfaces/signature-management-response.interface";

export const formatSignaturesAdapter = (data: ContractResponse): ContractResponseFormat => {
	return {
		content: data.content.map(contract => ({
			idContract: contract.idContrato,
			contractCode: contract.codigoContrato,
			companyCode: contract.codigoEmpresa,
			title: contract.titulo,
			contractStatus: contract.estadoContrato,
			signers: contract.firmantes.map(firmante => ({
				idSigner: firmante.idFirmante,
				clientCode: firmante.codCliente,
				corporateClientCode: firmante.codClienteCorp,
				fullName: firmante.nombresCompleto,
				signerEmail: firmante.emailFirmante,
				signerDocType: firmante.tipoDocFirmante,
				signerStatus: firmante.estadoFirmante,
				registeredBy: firmante.codigoUsuReg,
				signerName: firmante.nombreFirmante,
				signerDocNumber: firmante.numDocFirmante,
			}))
		})),
		pageable: {
			pageNumber: data.pageable.pageNumber,
			pageSize: data.pageable.pageSize,
			sort: data.pageable.sort,
			offset: data.pageable.offset,
			paged: data.pageable.paged,
			unpaged: data.pageable.unpaged,
		},
		totalPages: data.totalPages,
		totalElements: data.totalElements,
		last: data.last,
		size: data.size,
		number: data.number,
		sort: data.sort,
		numberOfElements: data.numberOfElements,
		first: data.first,
		empty: data.empty
	};
};

export const formatSignaturesCorpAdapter = (data: ISignatoryCorpBase[]): ISignatoryCorpFormat[] => {
	return data.map(signer => ({
		idSigner: signer.idFirmante,
		charge: signer.cargo,
		companyCode: signer.codigoEmpresa,
		docNumber: signer.nroDoc,
		docType: signer.tipoDoc,
		email: signer.email,
		name: signer.nombre,
		status: signer.estado,
		descDocType: signer.descTipoDoc
	}));
};