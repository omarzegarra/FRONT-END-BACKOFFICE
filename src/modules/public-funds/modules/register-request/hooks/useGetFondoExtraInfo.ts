import { useQuery } from "@tanstack/react-query"
import { formatSchemaToExtraInfo } from "../adapter/register-request";
import { getFondoExtraInfo } from "modules/public-funds/services/public-funds.service";

export const useGetFondoExtraInfo = ({codFondo} : {codFondo: string}) => {
    const {data: infoFondo, isFetching: isFetchingInfoFondo} = useQuery({
      queryKey: ["getFondoExtranInfo", codFondo],
      queryFn: async () => {
        const d = await getFondoExtraInfo(codFondo);
        return formatSchemaToExtraInfo(d.data);
      },
      enabled: !!codFondo,
    });
  return {
    infoFondo, 
    isFetchingInfoFondo
  }
}
