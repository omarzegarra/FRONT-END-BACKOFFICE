const ESTADO_LABELS: Record<string, string> = {
    Vigente: "Vigente",
    Proximo: "Próximo",
    Vencido: "Vencido",
    Pendiente: "Pendiente",
};

const ESTADO_STYLES: Record<string, string> = {
    Vigente: "bg-green-50 text-green-700",
    Proximo: "bg-yellow-50 text-yellow-600",
    Vencido: "bg-red-50 text-red-600",
    Pendiente: "bg-gray-50 text-white",
};

export const EstadoBadge = ({ estado }: { estado: string }) => (
    <span className={`px-6 py-2 rounded-md text-xs font-medium ${ESTADO_STYLES[estado] ?? "bg-gray-50 text-gray-500 border border-gray-400"}`}>
        {ESTADO_LABELS[estado] ?? estado}
    </span>
);