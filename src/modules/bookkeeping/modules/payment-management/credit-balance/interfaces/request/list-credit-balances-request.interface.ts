export interface ListCreditBalancesRequest {
        codigoCliente?: number | null;
        ruc?: string | null;
        codigoBanco?: number | null;
        numeroOperacion?: string | null;
        codigoMoneda?: number | null;
        textoBusqueda?: string | null;
        page: number;
        size: number;
}