"use client";

interface IUrlParams {
  page: number;
  size: number;
}

interface Props {
  totalElement: number;
  setUrlParams?: (data: Partial<IUrlParams>) => void;
  size?: number;
  clearRowSelect?: () => void;
  lastOpntion?: number;
}

export const TotalElementSelect = ({
  totalElement,
  setUrlParams,
  size,
  clearRowSelect,
  lastOpntion
}: Props) => {
  const onChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setUrlParams({ size: +e.target.value, page: 1 });
    if (clearRowSelect) {
      clearRowSelect();
    }
  };

  return (
    <div className="text-blue-300 flex gap-x-2 items-center text-xs lg:text-base">
      <span>Mostrar</span>
      <select
        name="quantity"
        className="border-blue-400 border bg-white rounded-[10px] py-2 p-[10px]"
        value={size}
        onChange={onChange}
      >
        <option value={5}>5</option>
        <option value={10}>10</option>
        <option value={20}>20</option>
        {
          lastOpntion && (
            <option value={lastOpntion}>{lastOpntion}</option>
          )
        }
      </select>
      <span>de {totalElement} entradas</span>
    </div>
  );
};
