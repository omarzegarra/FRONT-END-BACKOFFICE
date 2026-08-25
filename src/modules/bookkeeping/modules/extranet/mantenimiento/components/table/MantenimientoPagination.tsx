"use client";

interface Props {
  page: number;
  totalPages: number;
  size: number;
  totalElements: number;
  setPage: (p: number) => void;
  setSize: (s: number) => void;
}

const MantenimientoPagination: React.FC<Props> = ({
  page,
  totalPages,
  size,
  totalElements,
  setPage,
  setSize,
}) => {

  const start = totalElements === 0 ? 0 : page * size + 1;
  const end = totalElements === 0 ? 0 : Math.min((page + 1) * size, totalElements);

  const getPages = () => {
    const pages = [];
    const startPage = Math.max(0, page - 2);
    const endPage = Math.min(totalPages, page + 3);

    for (let i = startPage; i < endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  return (
    <div className="flex justify-between items-center mt-4 text-sm">

      {/* INFO */}
      <div className="text-gray-500">
        Mostrando <span className="font-medium">{start}</span> -{" "}
        <span className="font-medium">{end}</span> de{" "}
        <span className="font-medium">{totalElements}</span>
      </div>

      {/* CONTROLES */}
      <div className="flex items-center gap-2">

        {/* Page size */}
        <select
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          className="border rounded px-2 py-1 text-sm"
        >
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>

        {/* Prev */}
        <button
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 border rounded disabled:opacity-30"
        >
          ←
        </button>

        {/* Pages */}
        {getPages().map((i) => (
          <button
            key={i}
            onClick={() => setPage(i)}
            className={`px-3 py-1 rounded ${
              page === i
                ? "bg-[#0E1B4D] text-white"
                : "border hover:bg-gray-100"
            }`}
          >
            {i + 1}
          </button>
        ))}

        {/* Next */}
        <button
          disabled={page === totalPages - 1}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 border rounded disabled:opacity-30"
        >
          →
        </button>

      </div>
    </div>
  );
};

export default MantenimientoPagination;