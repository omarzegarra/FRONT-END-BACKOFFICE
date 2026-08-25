import { ICommentData, ICommentFormatData, ICommentStatusData, ICommentStatusFormatData } from "../interfaces/response/value-letter.interface";

export const formatAdapterCommentStatus = (data: ICommentStatusData): ICommentStatusFormatData => {
	return {
		letterCode: data.codCarta,
		clientCode: data.codCliente,
		clientName: data.nomCliente,
		valueCode: data.codValor,
		statusCode: data.codEstado,
		statusDescription: data.descEstado,
		regUser: data.usuReg,
		regUserName: data.nomUsuReg,
		regDate: data.fecReg,
		regTime: data.horReg,
		commentCount: data.cantComentarios,
		comments: formatAdapterComments(data.comentarios)
	};
};

const formatAdapterComments = (data: ICommentData[]): ICommentFormatData[] => {
	return data.map(data => ({
		letterCode: data.codCarta,
		valueCode: data.codValor,
		regUser: data.usuReg,
		regUserName: data.nomUsuReg,
		regDate: data.fechaReg,
		regTime: data.horaReg,
		commentText: data.textoComentario,
	}));
};