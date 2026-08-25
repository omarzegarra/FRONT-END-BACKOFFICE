import { INDIVIDUAL_EVALUATION_SETTINGS_BAR } from "../../../const";
import { ClientReportScore } from "../../../interface/response/process-client.interface";
import { CustomBarchart } from "../CustomBarchart";

interface BarChartIndividualEvaluationProps {
  data: ClientReportScore;
}

export const BarChartIndividualEvaluation = ({
  data,
}: BarChartIndividualEvaluationProps) => {
  const QUANTITATIVE_DATA = [
    {
      name: "Pagos a Coril",
      value: data.quantitativeCorilPaymentsScore,
    },
    {
      name: "Arreglos",
      value: data.quantitativeArrangementsScore,
    },
    {
      name: "Total de protestos",
      value: data.quantitativeTotalProtestsScore,
    },
    {
      name: "Calificación SBS",
      value: data.quantitativeSbsRatingScore,
    },
    {
      name: "Score Sentinel",
      value: data.quantitativeSentinelScoreRating,
    },
    {
      name: "Años de mercado",
      value: data.quantitativeYearsInMarketScore,
    },
  ];

    const QUALITATIVE_DATA = [
    {
      name: "Grupo Económico",
      value: data.qualitativeEconomicGroupScore,
    },
    {
      name: "Opinión Gerencia",
      value: data.qualitativeManagementOpinionScore,
    },
    {
      name: "Sector Económico",
      value: data.qualitativeEconomicSectorScore,
    },
    {
      name: "Tamaño Empresa",
      value: data.qualitativeCompanySizeScore,
    },
  ];

  return (
    <div className="flex mt-4 flex-col lg:flex-row gap-y-4 gap-x-7">
      <div className="flex-1 bg-white p-6 rounded-[10px]">
        <h4 className="font-bold text-base text-blue-300 mb-6">
          Análisis Cuantitativo
        </h4>
        <CustomBarchart
          chartSetting={INDIVIDUAL_EVALUATION_SETTINGS_BAR}
          data={QUANTITATIVE_DATA}
          yAxis={{
            scaleType: "band",
            dataKey: "name",
          }}
          series={{
            dataKey: "value",
          }}
        />
      </div>
      <div className="flex-1 bg-white p-6 rounded-[10px]">
        <h4 className="font-bold text-base text-blue-300 mb-6">
          Análisis Cualitativo
        </h4>
        <CustomBarchart
          chartSetting={INDIVIDUAL_EVALUATION_SETTINGS_BAR}
          data={QUALITATIVE_DATA}
          yAxis={{
            scaleType: "band",
            dataKey: "name",
          }}
          series={{
            dataKey: "value",
          }}
        />
      </div>
    </div>
  );
};
