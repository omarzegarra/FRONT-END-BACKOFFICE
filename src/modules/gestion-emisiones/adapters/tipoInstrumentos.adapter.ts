export const adaptTiposInstrumentos = (data: any[]): { value: string; label: string }[] => {
    return data.map((item) => ({
        value: item.dcor80?.trim() ?? "",
        label: item.dlar80?.trim() ?? "",
    }))
}