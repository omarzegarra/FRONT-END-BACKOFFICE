export const TituloResumen = ({ nomEmpresa, tituloReporte }: { nomEmpresa: string, tituloReporte }) => {
  return (
    <div className="border rounded overflow-x-auto">
      <table className="min-w-full text-xs border-collapse">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-3 py-2 text-center font-semibold">
              { nomEmpresa }
            </th>
          </tr>
          <tr>
            <th className="px-3 py-1 text-center font-semibold">
              { tituloReporte }
            </th>
          </tr>
        </thead>
      </table>
    </div>
  );
};