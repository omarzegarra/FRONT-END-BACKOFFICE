interface Props {
  size: number;
  totalElement: number;
  onChangeSelect: (e:number) => void;
}

export const LocalElementSelect = ({size, totalElement, onChangeSelect}:Props) => {

  const onChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChangeSelect(+e.target.value);
  }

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
      </select>
      <span>de {totalElement} entradas</span>
    </div>
  );
};
