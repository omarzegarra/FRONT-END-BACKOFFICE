import { ArrowLeftTableIcon } from "@global/icons";
import { generatePaginationNumber } from "@global/utils/generatePaginationNumber";

interface Props {
  currentPage: number;
  totalPages: number;
  onPagination: (page: number) => void;
}

export const LocalPagination = ({
  currentPage,
  totalPages,
  onPagination,
}: Props) => {
  const createPage = (pageNumber: number | string) => {
    if (pageNumber === "...") {
      return;
    }

    if (+pageNumber <= 0) {
      return;
    }

    if (+pageNumber > totalPages) {
      return;
    }

    return onPagination(+pageNumber);
  };

  const allPages = generatePaginationNumber(currentPage, totalPages);

  return (
    <div className="bg-white rounded-lg p-2 flex items-center gap-x-3">
      <button
        className="bg-[#F1F7FF] text-blue-300  rounded-lg px-2 py-1 cursor-pointer flex items-center justify-center hover:bg-blue-300 hover:text-white w-6 h-6 lg:w-[44px] lg:h-[32px]"
        type="button"
        onClick={() => createPage(currentPage - 1)}
      >
        <ArrowLeftTableIcon sx={{ fontSize: "10px" }} />
      </button>
      {allPages.map((page, index) => (
        <button
          key={index}
          className={`hidden bg-[#F1F7FF] rounded-lg px-2 py-1 cursor-pointer lg:flex items-center justify-center min-w-[26px] h-[32px] text-blue-300 hover:bg-blue-300 hover:text-white ${
            page === currentPage && "bg-blue-300 text-white"
          }`}
          type="button"
          onClick={() => createPage(page)}
        >
          {page}
        </button>
      ))}
      <button
        className="bg-[#F1F7FF] text-blue-300 rounded-lg px-2 py-1 cursor-pointer flex items-center justify-center hover:bg-blue-300 hover:text-white w-6 h-6 lg:w-[44px] lg:h-[32px]"
        type="button"
        onClick={() => createPage(currentPage + 1)}
      >
        <ArrowLeftTableIcon
          sx={{ fontSize: "10px", transform: "rotate(180deg)" }}
        />
      </button>
    </div>
  );
};
