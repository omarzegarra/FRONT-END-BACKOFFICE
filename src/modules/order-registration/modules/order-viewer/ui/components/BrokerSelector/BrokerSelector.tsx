import { useOrderViewerParams } from '../../../store/useOrderViewerParams';

const MARKET_OPTIONS = [
  { value: '',           label: 'Todos' },
  { value: 'L',    label: 'Nacional' },
  { value: 'V',  label: 'Extranjero' },
];

export const BrokerSelector = () => {
  const setUrlParams = useOrderViewerParams((s) => s.setUrlParams);
  const broker = useOrderViewerParams((s) => s.urlParams.broker);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setUrlParams({ broker: e.target.value as '' | 'L' | 'V', page: 1 });
  };

  return (
    <div className='flex items-center gap-3'>
      <span className='text-sm text-[#14205B] font-medium'>Broker:</span>
    <select
      value={broker}
      onChange={handleChange}
      className='border border-[#2F4374] rounded-[10px] px-4 py-2 text-sm text-[#14205B] bg-white min-w-[160px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1164E7]'
    >
      {MARKET_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    </div>
  );
};
