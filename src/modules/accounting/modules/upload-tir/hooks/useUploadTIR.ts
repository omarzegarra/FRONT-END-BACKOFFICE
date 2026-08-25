import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQuery } from "@tanstack/react-query";
import { formatTimelineAdapter } from "modules/accounting/adapter/timeline.adapter";
import {
  getTimeLine,
  uploadTIR,
} from "modules/accounting/services/accounting.service";
import { useState } from "react";
import { toast } from "react-toastify";

interface IFilterTableTimleline {
  page: number;
  size: number;
}

export const useUploadTIR = () => {
  const [dateTir, setDateTir] = useState<string>("");
  const [filterTableTir, setFilterTableTir] = useState<IFilterTableTimleline>({
    page: 1,
    size: 10,
  });

  const setLoader = useLoaderStore((state) => state.setLoader);
  const user = useAuthStore((state) => state.user);

  const {
    mutateAsync,
    isPending: isPendingUpload,
    isSuccess,
  } = useMutation({
    mutationFn: async (body: FormData) => {
      setLoader(true);
      const response = await uploadTIR(body);
      return response;
    },
    onSuccess: (data) => {
      setDateTir(data.data.fecha);
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { data: dataTimeline, isFetching: isFetchingTimeline } = useQuery({
    queryKey: ["timeline", { dateTir, filterTableTir }],
    queryFn: async () => {
      const response = await getTimeLine({
        date: dateTir,
        page: String(filterTableTir.page),
        size: String(filterTableTir.size),
      });
      const data =
        response.data.content.length > 0
          ? formatTimelineAdapter(response.data.content)
          : [];
      return {
        totalElements: response.data.totalElements,
        totalPages: response.data.totalPages,
        timeline: data,
      };
    },
    enabled: !!dateTir,
    initialData: {
      totalElements: 0,
      totalPages: 0,
      timeline: [],
    },
  });

  const setUrlParamsTableTimeline = (data: Partial<IFilterTableTimleline>) => {
    setFilterTableTir((prev) => ({
      ...prev,
      ...data,
    }));
  };

  const handleUploadTIR = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append(
      "data",
      new Blob([JSON.stringify({ usuario: user })], {
        type: "application/json",
      })
    );

    await mutateAsync(formData);
  };

  return {
    handleUploadTIR,
    isPendingUpload,
    isSuccess,
    dataTimeline,
    isFetchingTimeline,
    dateTir,
    filterTableTir,
    setUrlParamsTableTimeline,
  };
};
