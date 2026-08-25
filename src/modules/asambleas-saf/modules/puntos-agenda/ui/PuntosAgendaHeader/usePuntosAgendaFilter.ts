import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter, useSearchParams } from "next/navigation";
import { useFilterParamsPuntosAgenda } from "../../store/useFilterParamsPuntosAgenda";
import { puntosAgendaFilterSchema, PuntosAgendaFilterSchema } from "../../schema/puntos-agenda..schema";
import { formatSchemaToFilterBody } from "../../adapter/puntos-agenda";
import { DEFAULT_AGENDA_ITEMS_FILTER } from "../../const";
import { useGetListFundAgendaPoints } from "../../hooks/useGetListFundAgendaPoints";
import { useExportAgendaExcel } from "../../hooks/useExportAgendaExcel";


export const usePuntosAgendaFilter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState("");

  const yearRequest = searchParams.get("year");
  const yearField = yearRequest === null ? String(new Date().getFullYear()) : yearRequest;

  const fundCodeRequest = searchParams.get("fundCode");
  const fundCodeField = fundCodeRequest === null ? "0" : fundCodeRequest;

  const { control, handleSubmit, formState: { isValid }, watch, setValue } = useForm<PuntosAgendaFilterSchema>({
    defaultValues: {
      ...DEFAULT_AGENDA_ITEMS_FILTER,
      year: yearField,
      fundCode: fundCodeField,
    },
    mode: "all",
    resolver: yupResolver(puntosAgendaFilterSchema),
  });

  const year = watch("year");

  const { fundList, isFetchingFundList } = useGetListFundAgendaPoints(year, search);
  const { exportAgendaAsync } = useExportAgendaExcel();

  const setBodyRequest = useFilterParamsPuntosAgenda((state) => state.setBodyRequest);

  useEffect(() => {
    setValue("fundCode", "0");
  }, [setValue, year]);

  const onSubmit = (data: PuntosAgendaFilterSchema) => {
    const formatData = formatSchemaToFilterBody(data);
    setBodyRequest(formatData);
    const newSearchParams = new URLSearchParams(searchParams.toString());

    Object.entries(data).forEach(([key, value]) => {
      if (value) {
        newSearchParams.set(key, String(value));
      } else {
        newSearchParams.set(key, "");
      }
    });
    router.push(
      `/intranet/asambleas-saf/puntos-agenda?${newSearchParams.toString()}`,
      { scroll: false }
    );
  };

  const handleExportExcel = () => {
    exportAgendaAsync(year)
  }

  return {
    control,
    setSearch,
    isValid,
    fundList,
    isFetchingFundList,
    handleSubmit: handleSubmit(onSubmit),
    handleExportExcel
  };
};
