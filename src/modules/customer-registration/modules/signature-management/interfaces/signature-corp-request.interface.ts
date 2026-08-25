import { ISignatoryCorpBase } from "./signature-corp-response.interface";

export interface ISignatureCorporateRequest {
	company: string;
	params: Record<string, number>;
}

export interface IUpdateSignatureCorporateStatusRequest {
	idFirmante: string;
	estado: string;
}

export type ISignatoryCorporateUpdateRequest = Omit<ISignatoryCorpBase, "estado" | "descTipoDoc">;

export type IRegisterSignatoryCorporateRequest = Omit<ISignatoryCorpBase, "estado" | "idFirmante" | "descTipoDoc">;



