export interface ITableApproval {
	usuario: string;
	nroOrden: string;
	idTipoOrden: string;
	codCli: string;
	accion: string;
	nroOrdenGen: string;
}

export interface IBaseBodyTableApproval {
	ordenes: ITableApproval[];
}