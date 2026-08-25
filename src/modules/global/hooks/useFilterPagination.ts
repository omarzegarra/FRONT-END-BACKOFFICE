import { useState } from "react";

interface IUrlParams {
  page: number;
  size: number;
}

export const useFilterPagination = () => {
  const [totalPages, setTotalPages] = useState(0);
  const [totalElement, setTotalElement] = useState(0);

  const [urlParams, setUrlParams] = useState({
    page: 1,
    size: 5,
  });

  const onSetUrlParams = (data: Partial<IUrlParams>) => {
    setUrlParams((prev) => ({
      ...prev,
      ...data,
    }));
  }

  return {
    totalPages,
    setTotalPages,
    totalElement,
    setTotalElement,
    urlParams,
    setUrlParams,
    onSetUrlParams
  };
};
