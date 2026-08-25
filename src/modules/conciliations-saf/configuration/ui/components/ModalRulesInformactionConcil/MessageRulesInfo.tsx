
export const MessageRulesInfo = () => {
  const rules = [
    {
      title: "Identificación del proceso de carga",
      description: (
        <>
          El proceso de carga identifica las primeras 5 posiciones del nombre del
          archivo, las cuales corresponden al proceso de conciliaciones Cavali.
          Actualmente se reconocen los siguientes prefijos:
          <ul className="list-disc list-inside mt-2 space-y-1 text-sm text-slate-700">
            <li>scoti</li>
            <li>fondo</li>
          </ul>
        </>
      ),
    },
    {
      title: "Extensión del archivo",
      description: "La extensión del archivo debe ser .txt.",
    },
    {
      title: "Configuración de nuevos intermediarios",
      description:
        `Si un nuevo itermediairio inicia operaciones con la SAF, sera necesario revisar si el agente de intermediación se encuentra en la base de los datos tabla CVLF002 (S:\\01. Archivos_Fondos\\Tabla de intermediarios).`,
    },
    {
      title: "Procesamiento único de archivos",
      description:
        "Cada archivo se procesa una sola vez. Si es necesario realizar otra carga, debe cambiarse el nombre del archivo de forma que no se repita, manteniendo el prefijo y la extensión.",
    },
  ];

  return (
    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 shadow-sm">
      <div className="space-y-4 mb-3 w-full">
        <h2 className="text-lg text-center font-semibold text-slate-800">
          PROCEDA A CARGAR ARCHIVOS
        </h2>
        <span className="text-base">Tener en consideración las siguientes reglas:</span>
      </div>

      <ol className="list-decimal list-inside space-y-3 text-slate-700 text-sm">
        {rules.map((rule, index) => (
          <li key={index} className="leading-relaxed">
            <span className="font-medium text-slate-800">{rule.title}.</span>{" "}
            {rule.description}
          </li>
        ))}
      </ol>
    </div>
  );
};
