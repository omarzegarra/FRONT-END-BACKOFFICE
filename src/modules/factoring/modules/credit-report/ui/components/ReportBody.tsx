import { BoxLabelInput } from "./BoxLabelInput";
import { SubtitleBox } from "./SubtitleBox";

export const ReportBody = () => {
  return (
    <div className="w-full p-5 flex flex-col gap-5">
      <div className="flex flex-col gap-4">
        <SubtitleBox variant="blue" subtitle="Descripción del Negocio" />
        <div className="w-full bg-white text-base font-medium py-2 px-3.5 rounded-[10px] text-blue-300 border border-blue-300">
          --
        </div>
      </div>
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="w-full flex flex-col gap-5 lg:w-1/3">
          <SubtitleBox variant="blue" subtitle="Datos de la operación" />
          <BoxLabelInput
            label="Monto solicitado"
            value="USD 100,000"
            variant="blue"
          />
          <BoxLabelInput
            label="Tipo de operación"
            value="Ampliación"
            variant="blue"
          />
          <BoxLabelInput
            label="Clientes desde"
            value="Mayo 2023"
            variant="blue"
          />
          <BoxLabelInput
            label="Línea Aprobada"
            value="USD 80,000"
            variant="blue"
          />
          <BoxLabelInput
            label="Analista de Créditos"
            value="Fiorella Rodriguez"
            variant="blue"
          />
          <BoxLabelInput
            label="Jefe de Créditos"
            value="Ronar Bermudez"
            variant="blue"
          />
        </div>
        <div className="w-full flex flex-col gap-5 lg:w-2/3">
          <SubtitleBox variant="blue" subtitle="Datos de la operación" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <BoxLabelInput label="RUC" value="20xxxx" variant="blue" />
            <BoxLabelInput
              label="Inicio de actividad"
              value="08/07/2010"
              variant="blue"
            />
            <BoxLabelInput
              label="Razón Social"
              value="EMUSA PERU SAC"
              variant="blue"
            />
            <BoxLabelInput
              label="Deuda Coactiva"
              value="S/ ---"
              variant="blue"
            />
            <BoxLabelInput label="Departamento" value="Lima" variant="blue" />
            <BoxLabelInput
              label="Omisión Tributario"
              value="S/ ---"
              variant="blue"
            />
            <BoxLabelInput label="Provincia" value="Lima" variant="blue" />
            <BoxLabelInput
              label="Cantidad de trabajadores"
              value="579"
              variant="blue"
            />
            <BoxLabelInput label="Distrito" value="San Isidro" variant="blue" />
            <BoxLabelInput
              label="Nro de locales anexos"
              value="05 locales"
              variant="blue"
            />
            <BoxLabelInput
              label="Domicilio Fiscal"
              value="Jr. Pacto Andino N° 124"
              variant="blue"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="w-full flex flex-col gap-5 lg:w-2/3">
          <SubtitleBox variant="blue" subtitle="Finexo" />
          <BoxLabelInput
            label="Promedio de pagos mensuales"
            value="USD 344,522"
            variant="blue"
          />
          <SubtitleBox variant="gray" subtitle="Análisis últimos 09 meses" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <BoxLabelInput
              label="Total pagado"
              value="USD 3,100,000"
              variant="blue"
            />
            <BoxLabelInput
              label="% Promedio de pagos <= 8 días"
              value="100.00%"
              variant="blue"
            />
            <BoxLabelInput
              label="% Sin reprogramaciones:"
              value="0.00%"
              variant="blue"
            />
            <BoxLabelInput
              label="Meses Abonados / últ. 9 meses"
              value="9 meses"
              variant="blue"
            />
          </div>
          <SubtitleBox variant="gray" subtitle="Análisis Histórico:" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <BoxLabelInput
              label="Total pagado"
              value="USD 26,098,920"
              variant="blue"
            />
            <BoxLabelInput
              label="% Promedio de pagos <= 8 días"
              value="96.44%"
              variant="blue"
            />
            <BoxLabelInput
              label="% Sin reprogramaciones:"
              value="0.00%"
              variant="blue"
            />
          </div>
        </div>
        <div className="w-full flex flex-col gap-5 lg:w-1/3">
          <SubtitleBox variant="blue" subtitle="Información Top 10 mil" />
          <BoxLabelInput
            label="Ranking Top 10mil"
            value="Puesto 4,084"
            variant="blue"
          />
          <BoxLabelInput
            label="Facturación 2024"
            value="USD 78,000"
            variant="blue"
          />
          <BoxLabelInput
            label="Tamaño de empresa"
            value="Gran empresa"
            variant="blue"
          />
          <BoxLabelInput
            label="Grupo económico"
            value="No pertenece"
            variant="blue"
          />
          <SubtitleBox variant="blue" subtitle="Inspektor" />
          <BoxLabelInput
            label="Semáforo verde"
            value="Sin observaciones"
            variant="blue"
          />
          <BoxLabelInput
            label="Semáforo amarillo"
            value="Sin observaciones"
            variant="blue"
          />
          <BoxLabelInput
            label="Semáforo rojo "
            value="Sin observaciones"
            variant="blue"
          />
        </div>
      </div>
      <SubtitleBox variant="blue" subtitle="Sentinel (S/ . 000)" />
      <div className="flex flex-col gap-5 lg:flex-row">
        <div className="w-full flex flex-col gap-5 lg:w-2/3">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
            <BoxLabelInput
              label="Nro de locales anexos"
              value="05 locales"
              variant="blue"
            />
            <BoxLabelInput
              label="Domicilio Fiscal"
              value="Jr. Pacto Andino N° 124"
              variant="blue"
            />
          </div>
          <SubtitleBox variant="gray" subtitle="Calificación [SBS]" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <BoxLabelInput label="NOR" value="95.00%" variant="blue" />
            <BoxLabelInput label="DUD" value="0.00%" variant="blue" />
            <BoxLabelInput label="CPP" value="0.00%" variant="blue" />
            <BoxLabelInput label="PER" value="0.00%" variant="blue" />
            <BoxLabelInput label="DEF" value="0.00%" variant="blue" />
            <BoxLabelInput label="SCAL" value="0.00%" variant="blue" />
          </div>
        </div>
        <div className="w-full flex flex-col gap-5 lg:w-1/3">
          <SubtitleBox variant="gray" subtitle="Otros vencidos S/" />
          <BoxLabelInput
            label="Protestos sin regularizar"
            value="S/"
            variant="blue"
          />
          <BoxLabelInput label="Doc. Impagos" value="S/" variant="blue" />
          <BoxLabelInput label="Deuda Tributaria" value="S/" variant="blue" />
          <BoxLabelInput label="Deuda Laboral" value="S/" variant="blue" />
        </div>
      </div>
      <SubtitleBox variant="blue" subtitle="Comentario de Riesgos" />
      <div className="w-full bg-white text-base font-medium py-2 px-3.5 rounded-[10px] text-blue-300 border border-blue-300">
        --
      </div>
    </div>
  );
};
