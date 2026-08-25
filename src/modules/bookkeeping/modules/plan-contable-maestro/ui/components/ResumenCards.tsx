import { IResumenResponse } from "../../interface/sincronizacion.interface";

interface ResumenCardsProps {
  resumen: IResumenResponse | null;
}

export const ResumenCards = ({ resumen }: ResumenCardsProps) => {
  const items = [
    { title: resumen?.totalCuentas     ?? 0, subtitle: "Total",      className: "border-slate-200 bg-slate-50 text-slate-700" },
    { title: resumen?.identicas        ?? 0, subtitle: "Idénticas",  className: "border-green-200 bg-green-50 text-green-700" },
    { title: resumen?.nombreDiferente  ?? 0, subtitle: "Divergentes",className: "border-amber-200 bg-amber-50 text-amber-700" },
    { title: resumen?.pendientesDecision ?? 0, subtitle: "Pendientes", className: "border-blue-200 bg-blue-50 text-blue-600" },
    { title: resumen?.parciales        ?? 0, subtitle: "Parciales",  className: "border-rose-200 bg-rose-50 text-rose-700" },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
      {items.map((item) => (
        <div key={item.subtitle} className={`rounded-lg border px-4 py-4 text-center ${item.className}`}>
          <p className="text-xl font-semibold">{item.title}</p>
          <p className="mt-1 text-xs font-medium">{item.subtitle}</p>
        </div>
      ))}
    </div>
  );
};