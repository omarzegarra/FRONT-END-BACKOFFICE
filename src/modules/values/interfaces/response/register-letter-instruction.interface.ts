import { BaseResponse } from "@global/global.interface";

export interface LetterInstruction {
	codCarta: number;
	codEmpresa: number;
	nomEmpresa: string;
	codCliente: number;
	nomCliente: string;
	referencia: string;
	firmaCarta: string;
	estadoCarta: string;
	desEstadoCarta: string;
	usuRegCarta: string;
	fecRegCarta: string;
	horRegCarta: string;
	numValores: number;
	flagInforma: string;
	codFuncionario: number;
	nomFuncionario: string;
}

export interface LetterInstructionMapper {
	letterCode: number;
	companyCode: number;
	companyName: string;
	clientCode: number;
	clientName: string;
	reference: string;
	letterSignature: string;
	letterStatus: string;
	letterStatusDescription: string;
	registeredBy: string;
	registrationDate: string;
	registrationTime: string;
	numberOfValues: number;
	reportFlag: string;
	employeeCode: number;
	employeeName: string;
}

export type IGetLetterInstructionResponse = BaseResponse<LetterInstruction>;

export type IRegisterLetterInstructionResponse = BaseResponse<{ codCarta: number; }>;