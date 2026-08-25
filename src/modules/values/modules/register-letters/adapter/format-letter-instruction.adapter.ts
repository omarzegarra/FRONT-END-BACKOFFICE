import { LetterInstruction, LetterInstructionMapper } from '../../../interfaces/response/register-letter-instruction.interface';

export const formatLetterInstructionAdapter = (data: LetterInstruction): LetterInstructionMapper => {
	return {
		letterCode: data.codCarta,
		companyCode: data.codEmpresa,
		companyName: data.nomEmpresa,
		clientCode: data.codCliente,
		clientName: data.nomCliente,
		reference: data.referencia,
		letterSignature: data.firmaCarta,
		letterStatus: data.estadoCarta,
		letterStatusDescription: data.desEstadoCarta,
		registeredBy: data.usuRegCarta,
		registrationDate: data.fecRegCarta,
		registrationTime: data.horRegCarta,
		numberOfValues: data.numValores,
		reportFlag: data.flagInforma,
		employeeCode: data.codFuncionario,
		employeeName: data.nomFuncionario
	};
};
