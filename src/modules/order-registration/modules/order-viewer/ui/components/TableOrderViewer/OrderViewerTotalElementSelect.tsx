"use client";

const PAGE_SIZE_OPTIONS = [5, 10, 20];

const ALL_OPTION_VALUE = "all";

interface Props {
  totalElement: number;
  size: number;
  showAll: boolean;
  maxAllPageSize: number;
  setUrlParams: (data: Partial<{ page: number; size: number; showAll: boolean }>) => void;
}

export const OrderViewerTotalElementSelect = ({
  totalElement,
  size,
  showAll,
  maxAllPageSize,
  setUrlParams,
}: Props) => {
  const isCapped = totalElement > maxAllPageSize;

  const onChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === ALL_OPTION_VALUE) {
      setUrlParams({ showAll: true, page: 1 });
      return;
    }

    setUrlParams({ showAll: false, size: +e.target.value, page: 1 });
  };

  return (
    <div className="text-blue-300 flex gap-x-2 items-center text-xs lg:text-base">
      <span>Mostrar</span>
      <select
        name="quantity"
        className="border-blue-400 border bg-white rounded-[10px] py-2 p-[10px]"
        value={showAll ? ALL_OPTION_VALUE : size}
        onChange={onChange}
      >
        {PAGE_SIZE_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
        {totalElement > 0 && (
          <option value={ALL_OPTION_VALUE}>
            {isCapped ? `Todo (máx. ${maxAllPageSize})` : "Todo"}
          </option>
        )}
      </select>
      <span>de {totalElement} entradas</span>
    </div>
  );
};
