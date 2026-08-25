export const ResumenItem = ({ label, value }: { label: string; value: any }) => (
  <div className="bg-gray-50 border rounded p-3">
    <p className="text-xs text-gray-500">{label}</p>
    <p className="text-sm font-medium">{value}</p>
  </div>
);