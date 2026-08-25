import { useQuery } from "@tanstack/react-query";
import { getPatrimoniesWithAccount } from "../services/patrimony.service";
import { IGetPatrimoniesWithAccountRequest } from "../interfaces/request/patrimony.interface";
import { useState } from "react";
import { formatDataPatrimony } from "../adapter/format-data-patrimony";

export const useGetPatrimoniesWithAccountQuery = (
  body: IGetPatrimoniesWithAccountRequest,
  params: { [key: string]: number; }
) => {

  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const getPatrimoniesWithAccountQuery = useQuery({
    queryKey: ["get-patrimonies-with-account", { body, params }],
    queryFn: async () => {
      if (!body.libreria && !body.fechaHasta) return [];
      const res = await getPatrimoniesWithAccount(body, params);
      const data = formatDataPatrimony(res.data.content);
      setTotalElements(res.data.totalElements);
      setTotalPages(res.data.totalPages);
      return data;
    },
    enabled: Boolean(body.codModulo),
  });

  return {
    ...getPatrimoniesWithAccountQuery,
    totalElements,
    totalPages,
  };
};
