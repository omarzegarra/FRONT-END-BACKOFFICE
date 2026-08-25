import { ArrowDownIcon } from "@global/icons";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  LinearProgress,
} from "@mui/material";
import { TableRequeriments } from "./TableRequeriments";
import { IRequirementsByCustomer } from "modules/customer-registration/interface/customer-requirements.interface";

interface ListRequirementsProps {
  requirements: IRequirementsByCustomer;
}

export const ListRequirements = ({ requirements }: ListRequirementsProps) => {
  const valuePercentage = parseInt(String(requirements?.percentage ?? 0), 10);

  const listRequeriments = requirements?.list || [];

  const totalCompleted = listRequeriments.filter(
    (item) =>
      item.companyCode &&
      item.customerCode &&
      item.attachmentPath &&
      item.attachmentDate && !!item.active
  );

  return (
    <Accordion defaultExpanded className="shadow-none mt-5">
      <AccordionSummary
        className="!bg-blue-300 flex items-center justify-between rounded-[10px] mt-3"
        expandIcon={<ArrowDownIcon sx={{ color: "#FFF", fontSize: "34px" }} />}
        sx={{
          flexDirection: "row-reverse",
        }}
      >
        <div className="flex items-center justify-between w-full">
          <h3 className="text-white font-bold text-sm ml-2">
            Total Requisitos
          </h3>
          <div className="flex flex-col">
            <div className="flex justify-between items-center text-white">
              <span>{valuePercentage}%</span>
              <span>total: {totalCompleted.length}/{listRequeriments.length}</span>
            </div>
            <div className="w-[129px] lg:w-[400px] h-fit">
              <LinearProgress variant="determinate" value={+valuePercentage} />
            </div>
          </div>
        </div>
      </AccordionSummary>
      <AccordionDetails
        sx={{
          padding: "0",
        }}
      >
        <TableRequeriments requirements={listRequeriments} />
      </AccordionDetails>
    </Accordion>
  );
};
