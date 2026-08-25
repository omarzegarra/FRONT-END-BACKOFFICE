import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import { ArrowDownIcon, CheckboxRedIcon, CheckWhiteIcon } from "@global/icons";
import { ChildrenAccordion } from "./ChildrenAccordion";
import { ChildrenAccordionNew } from "./ChildrenAccordionNew";

import { Owner } from "../../interface/customer-requirement.interface.new";
import { useState } from "react";

interface BeneficiaryAcordionProps {
  beneficiary: Owner[];
  title?: string;
  isBeneficiary?: boolean;
  isMancomuno? : boolean;
  isApoderado : boolean;
}

export const BeneficiaryAcordionNew = ({
  isApoderado,
  beneficiary,
  title,
  isBeneficiary,
  isMancomuno,
}: BeneficiaryAcordionProps) => {

  const [isExpanded, setIsExpanded] = useState(false);

  const isCoincidenceInspectorResult = beneficiary.some(b =>
    Object.values(b.holder.inspectorResult).some(value => value === true)
  );

   const isCoincidenceGoogleResult = beneficiary.some(b =>
    Object.values(b.holder.searchResult).some(value => value === true)
  );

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
       // className="!bg-[#C9DDFF] flex items-center justify-between rounded-[10px] mt-3"


        className={`flex items-center justify-between rounded-[10px] mt-3 ${
                      isMancomuno ? "!bg-[#C9DDFF]" :
                                ( isBeneficiary ? "!bg-[#E7F0FF]" : "!bg-[#C9DDFF]")
                    }`}

        expandIcon={<ArrowDownIcon className="text-blue-400 text-[34px]" />}
        sx={{
          flexDirection: "row-reverse",
        }}
      >
        <div className="flex items-center justify-between ml-4 w-full">
          <span className="text-blue-400 text-lg font-normal">{title}</span>
          {isCoincidenceGoogleResult || isCoincidenceInspectorResult ? (
                     <CheckboxRedIcon />
                   ) : (
                     <CheckWhiteIcon />
                   )}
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
            <ChildrenAccordionNew
              isBeneficiary = {isBeneficiary}
              isConyuge = {false}
              isMancomuno={isMancomuno}
              information={item}
              isApoderado={isApoderado}
              title={`${
                    isApoderado
                      ? "Apoderado"
                      : isBeneficiary
                        ? "Beneficiario"
                        : "Mancomunado"
                  } ${index + 1}`}
              key={index}
            />
          ))}
 
        </div>
      </AccordionDetails>
    </Accordion>
  );
};
