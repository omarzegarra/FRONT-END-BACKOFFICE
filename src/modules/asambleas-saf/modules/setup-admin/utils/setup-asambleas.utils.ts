import { IAsambleaLogResp, IAsambleaViewResp } from "../interface/setup-asamblea.interface";

export const getYearsAsambleas = () => {
    
    const listAnios = Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i);

    return listAnios.map(anio => ({
        label: String(anio),
        value: anio
    }))  
}

export const paginateSliceResult = (data: IAsambleaLogResp[], page: number, size: number) => {

    let initialPos = (page-1) * size;
    let finalPos = data.length < (page * size) 
        ? data.length
        : initialPos + size

    return data.slice(initialPos, finalPos);

}
