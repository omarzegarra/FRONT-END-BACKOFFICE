const TIPO_SERVICIOS_MOCK: { label: string; value: string }[] = [
    { label: "Servicio Demo 1", value: "1" },
	{ label: "Servicio Demo 2", value: "2" },
	{ label: "Servicio Demo 3", value: "3" },
]

export const useGetTipoServiciosList = () => {
    return {
        tipoServicioList: TIPO_SERVICIOS_MOCK,
        isFetchingTipoServicios: true
    }
}