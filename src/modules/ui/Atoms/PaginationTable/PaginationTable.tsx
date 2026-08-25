"use client";
import { ArrowLeftTableIcon } from "@global/icons";
import { generatePaginationNumber } from "../../../global/utils/generatePaginationNumber";
import { redirect, usePathname } from "next/navigation";

interface IUrlParams {
  page: number;
  size: number;
}

interface Props {
  totalPages: number;
  setUrlParams?: (data: Partial<IUrlParams>) => void;
  pageParams?: number;
  clearRowSelect?: () => void;
}

export const PaginationTable = ({
  totalPages,
  setUrlParams,
  pageParams,
  clearRowSelect
}: Props) => {
  const pathName = usePathname();

  const pageString = pageParams ?? 1;

  const currentPage = isNaN(+pageString) ? 1 : +pageString;

  if (currentPage < 1 || isNaN(+pageString)) {
    redirect(`${pathName}`);
  }

  const createPageUrl = (pageNumber: number | string) => {
    if (pageNumber === "...") {
      return;
    }

    if (+pageNumber <= 0) {
      return;
    }

    if (+pageNumber > totalPages) {
      return;
    }
    if (clearRowSelect) {
      clearRowSelect();
    }
    setUrlParams({ page: +pageNumber });
  };

  const allPages = generatePaginationNumber(currentPage, totalPages);

  return (
    <div className="bg-white rounded-lg p-2 flex items-center gap-x-3">
      <button
        onClick={() => createPageUrl(currentPage - 1)}
        className="bg-[#F1F7FF] text-blue-300  rounded-lg px-2 py-1 cursor-pointer flex items-center justify-center hover:bg-blue-300 hover:text-white w-6 h-6 lg:w-[44px] lg:h-[32px]"
      >
        <ArrowLeftTableIcon sx={{ fontSize: "10px" }} />
      </button>
      {allPages.map((page, index) => (
        <button
          key={index}
          onClick={() => createPageUrl(page)}
          className={`bg-[#F1F7FF] rounded-lg px-2 py-1 cursor-pointer flex items-center justify-center min-w-[26px] h-[32px] text-blue-300 hover:bg-blue-300 hover:text-white ${
            page === currentPage && "bg-blue-300 text-white"
          }`}
        >
          {page}
        </button>
      ))}
      <button
        onClick={() => createPageUrl(currentPage + 1)}
        className="bg-[#F1F7FF] text-blue-300 rounded-lg px-2 py-1 cursor-pointer flex items-center justify-center hover:bg-blue-300 hover:text-white w-6 h-6 lg:w-[44px] lg:h-[32px]"
      >
        <ArrowLeftTableIcon
          sx={{ fontSize: "10px", transform: "rotate(180deg)" }}
        />
      </button>
    </div>
  );
};
