import { BaseResponse } from "@global/global.interface"
import httpClient from "@global/providers/HttpProvider/http.service"
import { MassiveValueBody } from "../modules/operations/schema/massiveValue.schema"

export const approveMasive = (body:MassiveValueBody):Promise<BaseResponse> => {
  return httpClient("valor/registrar-masivo", {
    method: "put",
    body
  })
}