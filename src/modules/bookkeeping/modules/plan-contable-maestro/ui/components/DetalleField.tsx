export const DetalleField = ({ label, value }: { label: string; value?: string }) => (
  <div className="flex flex-col gap-1">
    <span className="text-sm font-medium text-gray-600">{label}</span>
    <span className="min-h-[40px] rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900">
      {value || "-"}
    </span>
  </div>
);