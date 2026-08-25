import { useIsMutating } from "@tanstack/react-query";
import { useSimulatorContext } from "../provider/SimulatorProvider";
import SimulatorFilters from "./componentes/SimulatorHeader/SimulatorFilters";
import { SimulatorPreviewDetail } from "./componentes/SimulatorPreview/SimulatorPreviewDetail";
import SimulatorPreviewHeader from "./componentes/SimulatorPreview/SimulatorPreviewHeader";
import { Skeleton } from "@mui/material";

export const SimulatorInvestmentFunds = () => {

  const { showSimulation } = useSimulatorContext();
  const isCalculating = useIsMutating({mutationKey: ["saf-simulate"]})

  return (
    <>
      <SimulatorFilters />

      {showSimulation || isCalculating > 0
        ? isCalculating
          ? <Skeleton
            className='bg-white rounded-[10px] w-full mt-4 p-6'
            variant='rectangular' height={400}
          />
          : <div className='bg-white rounded-[10px] w-full mt-4 p-5'>
            <SimulatorPreviewHeader />
          </div>
        : <></>
      }

    </>
  );
}