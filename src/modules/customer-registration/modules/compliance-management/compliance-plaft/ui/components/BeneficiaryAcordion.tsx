import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import { ArrowDownIcon, CheckWhiteIcon } from "@global/icons";
import { ChildrenAccordion } from "./ChildrenAccordion";
import { Holder } from "../../interface/customer-requirement.interface";
import { useState } from "react";

interface BeneficiaryAcordionProps {
  beneficiary: Holder[];
  title?: string;
  isBeneficiary?: boolean;
}

export const BeneficiaryAcordion = ({
  beneficiary,
  title,
  isBeneficiary = true,
}: BeneficiaryAcordionProps) => {

  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Accordion
      expanded={isExpanded}
      className="!shadow-none !before:h-0"
      sx={{
        "&:before": {
          display: "none",
          height: "0",
        },
      }}
      onChange={() => setIsExpanded(!isExpanded)}
    >
      <AccordionSummary
        className="!bg-[#E7F0FF] flex items-center justify-between rounded-[10px] mt-3"
        expandIcon={<ArrowDownIcon className="text-blue-400 text-[34px]" />}
        sx={{
          flexDirection: "row-reverse",
        }}
      >
        <div className="flex items-center justify-between ml-4 w-full">
          <span className="text-blue-400 text-lg font-normal">{title}</span>
          <CheckWhiteIcon />
        </div>
      </AccordionSummary>
      <AccordionDetails
        sx={{
          padding: "0",
          maxWidth: "98%",
          marginLeft: "auto",
        }}
      >
        <div className="flex flex-col gap-5 mt-5">
          {beneficiary.map((item, index) => (
            <ChildrenAccordion
              information={item}
              title={`${isBeneficiary ? "Beneficiario" : "Representante"} ${
                index + 1
              }`}
              key={index}
            />
          ))}
        </div>
      </AccordionDetails>
    </Accordion>
  );
};
