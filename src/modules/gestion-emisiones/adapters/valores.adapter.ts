export const adaptValoresInversionistas = (data: any[]): any[] => {
    return data.map((item) => ({
        id: String(item.codCliente),
        name: item.nombreInversionista,
        quantity: item.cantidadValores,
        codInversion: item.codInversion,
        estado: item.estado
    }))
}