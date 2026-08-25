import { ArrowDownIcon } from "@global/icons";
import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import { PersonalDataInformation } from "./PersonalDataInformation";
import { SearchResultBox } from "./SearchResult";

import { Holder } from "../../interface/customer-requirement.interface";
import {
  GOOGLE_INFORMATION,
  INSPECTOR_INFORMATION,
  SENTINEL_INFORMATION,
} from "../../constant";

interface ChildrenAccordionProps {
  information: Holder;
  title: string;
}

export const ChildrenAccordion = ({
  information,
  title,
}: ChildrenAccordionProps) => {
  return (
    <Accordion className="!shadow-none">
      <AccordionSummary
        className="!bg-[#EBEBEB] flex items-center justify-between rounded-[10px] mt-3"
        expandIcon={<ArrowDownIcon className="text-blue-400 text-[34px]" />}
        sx={{
          flexDirection: "row-reverse",
        }}
      >
        <span className="text-blue-400 text-lg font-normal">{title}</span>
      </AccordionSummary>
      <AccordionDetails
        sx={{
          padding: "0",
        }}
      >
        <PersonalDataInformation
          foreign={information.foreign}
          personalData={information.personalData}
          descriptionDocument={information.documentTypeDescription}
          isMain={false}
        />
        <SearchResultBox
          title="google"
          isConyuge={false}
          TypeDocument={information.documentType}
          searchResult={information.searchResult}
          arrayBase={GOOGLE_INFORMATION}
        />
        <SearchResultBox
          title="inspektor"
          isConyuge={false}
           TypeDocument={information.documentType}
          searchResult={information.inspectorResult}
          arrayBase={INSPECTOR_INFORMATION}
        />
        <SearchResultBox
          title="sentinel"
          isConyuge={false}
           TypeDocument={information.documentType}
          searchResult={information.sentinelResult}
          arrayBase={SENTINEL_INFORMATION}
        />
      </AccordionDetails>
    </Accordion>
  );
};
