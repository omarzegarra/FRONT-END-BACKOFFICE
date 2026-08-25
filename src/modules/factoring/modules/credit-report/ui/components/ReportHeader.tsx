import { BoxLabelInput } from "./BoxLabelInput";

export const ReportHeader = () => {
  return (
    <>
      <div className="bg-blue-300 text-white rounded-[10px] px-4 py-2.5">
        <h3 className="text-center font-bold text-lg">
          Reporte de crédito del Obligado EMUSA PERU S.A.C.
        </h3>
      </div>
      <div className="w-full mt-4 flex flex-col gap-4 lg:flex-row">
        <div className="bg-blue-300 p-5 grid grid-cols-1 rounded-[10px] w-full gap-x-3 gap-y-5 lg:w-2/3 md:grid-cols-2">
          <BoxLabelInput
            variant="white"
            label="Fecha de análisis:"
            value="25/03/2025"
          />
          <BoxLabelInput
            variant="white"
            label="Jefe de negocios:"
            value="Alexandra Castro"
          />
          <BoxLabelInput
            variant="white"
            label="Tipo de producto:"
            value="Factoring"
          />
          <BoxLabelInput
            variant="white"
            label="Área de origen:"
            value="Coril SAB"
          />
          <BoxLabelInput
            variant="white"
            label="Funcionario:"
            value="Kaira Ordoñez"
          />
        </div>
        <div className="w-full p-5 bg-white text-blue-300 lg:w-1/3">
          <h4 className="font-bold text-base">Score Reporte </h4>
          <div className="flex gap-x-2.5 mt-5">
            <div className="bg-[#E8E9EF] font-medium rounded-[4px] text-3xl w-16 h-16 flex items-center justify-center shrink-0">
              B+
            </div>
            <p>
              La empresa cuenta con una calificación de B+, con un puntaje de
              86.75 producto del escoring y los parámetros analizado.
            </p>
          </div>
          <span className="font-medium text-sm w-16 block">Riesgo Bajo</span>
        </div>
      </div>
    </>
  );
};
