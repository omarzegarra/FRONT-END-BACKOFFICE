import { useBancos } from "./useBancos";

export const useBancoRow = (patrimonio: string) => {
    return useBancos(patrimonio);
};