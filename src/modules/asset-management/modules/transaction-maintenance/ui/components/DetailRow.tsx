interface RowDetailTransactionProps {
  label: string;
  value: string;
  isFetching?: boolean;
}

export const DetailRow = ({
  label,
  value,
  isFetching,
}: RowDetailTransactionProps) => {
  return (
    <div className="flex justify-between items-center">
      <strong className="text-gray-400">{label}</strong>
      {isFetching ? (
        <div className="animate-pulse bg-gray-200 w-32 h-6 rounded-md" />
      ) : (
        <span className="text-gray-450">{value}</span>
      )}
    </div>
  );
};
