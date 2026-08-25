export interface IGetPatrimoniesRequest {
	codUsuario: string,
	codModulo: string,
	codOpcion: string,
}

export interface IGetPatrimoniesWithAccountRequest extends IGetPatrimoniesRequest {
	fechaHasta: string
	libreria: string
}