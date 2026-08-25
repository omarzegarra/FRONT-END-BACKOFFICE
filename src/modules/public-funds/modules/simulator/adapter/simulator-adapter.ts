import { createSelectAdapter } from "@global/adapters/create-select-adapter";
import { SimulatorReqSchema } from "../schema/simulator.schema";
import { ISimulatorFilterRequest } from "../interfaces/simulator.interface";
import dayjs from "dayjs";

export const formatListInvesmentFundsAdapter = createSelectAdapter("descripcion", "codFon");

export const formatSchemaToFilterBody = (data: SimulatorReqSchema, clientHasInvestment: boolean, userCode: string, 
    personType: string, simulatorAction: string) : ISimulatorFilterRequest => {
    return {
        codFon: data.investmentFund,
        dia: dayjs(data.investmentDate).format('DD/MM/YYYY'),
        montoInversion: data.invAmount.replace(/,/g, ''),
        tipoPersona: personType,
        validacionMonto: !!clientHasInvestment ? 0 : 1,
        codUsuario: userCode,
        tipoEvento: simulatorAction
    }
}
