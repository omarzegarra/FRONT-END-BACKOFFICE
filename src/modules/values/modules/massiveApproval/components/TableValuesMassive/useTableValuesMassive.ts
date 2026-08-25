import { useFilterPagination } from "@global/hooks/useFilterPagination";
import { useQuery } from "@tanstack/react-query";
import { formatBodyValuesAdapter } from "modules/values/modules/custody/adapter/format-body-values.adapter";
import { getValuesByCodeLetter } from "modules/values/modules/custody/services/value.service";
import { useRowSelect } from "@global/providers/RowSelectProvider";

export const useTableValuesMassive = (
  companyCode: string,
  letterCode: string
) => {
  const {
    setTotalPages,
    totalElement,
    totalPages,
    setTotalElement,
    urlParams,
    onSetUrlParams
  } = useFilterPagination();

  const { page, size } = urlParams;

  const { toggleSelectAllRows, selectRow, resetSelectRow } = useRowSelect();

  const { data: dataValues = [], isFetching: isFetchingValues } = useQuery({
    queryKey: ["data-values-massive", { companyCode, letterCode, page, size }],
    queryFn: async () => {
      const response = await getValuesByCodeLetter(
        { codCarta: +letterCode, codEmpresa: +companyCode, estado: null },
        page,
        size
      );

      const data = formatBodyValuesAdapter(response.data.content);

      setTotalPages(response.data.totalPages);
      setTotalElement(response.data.totalElements);

      return data;
    },
  });

  return {
    dataValues,
    isFetchingValues,
    page,
    size,
    totalElement,
    totalPages,
    toggleSelectAllRows,
    onSetUrlParams,
    selectRow,
    resetSelectRow
  };
};
