import httpClient from "@global/providers/HttpProvider/http.service";

export interface SegempVariable {
  codigoTabla: string;
  descripcionCorta: string;
  descripcionLarga: string;
}

export const getSegempVariables = async (
  codEmp: number,
  digide: number,
): Promise<SegempVariable[]> => {
  const res = await httpClient<{ data: SegempVariable[] }>(
    `segemp/variables/${codEmp}?digide=${digide}`,
    { method: "get" },
  );
  return res.data;
};
