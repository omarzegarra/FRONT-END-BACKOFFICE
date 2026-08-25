import { ITokenResponse } from "@global/interface/token.interface"
import httpClient from "@global/providers/HttpProvider/http.service"

const BASE_URL = process.env.NEXT_PUBLIC_OAUTH_BASE_URL!;

export const getAuthorized = async (body:FormData):Promise<ITokenResponse> => {
  return httpClient("oauth2/token", {
    method: "post",
    body,
    config: {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    },
    baseURL: BASE_URL,
  })
}