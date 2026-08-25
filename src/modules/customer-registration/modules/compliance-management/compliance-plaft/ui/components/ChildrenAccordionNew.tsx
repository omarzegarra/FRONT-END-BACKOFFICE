import { ArrowDownIcon, CheckboxRedIcon, CheckWhiteIcon } from "@global/icons";
import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import { PersonalDataInformation } from "./PersonalDataInformation";
import { SearchResultBox } from "./SearchResult";
import { Owner } from "../../interface/customer-requirement.interface.new";

import { Holder } from "../../interface/customer-requirement.interface";
import {
  GOOGLE_INFORMATION,
  INSPECTOR_INFORMATION,
  REGIMEN_INFORMATION,
  SENTINEL_INFORMATION,
} from "../../constant";
import { BeneficiaryAcordionNew } from "./BeneficiaryAcordionNew";

interface ChildrenAccordionProps {
  information: Owner;
  title: string;
  isMancomuno: boolean;
  isConyuge : boolean;
  isBeneficiary : boolean;
  isApoderado : boolean;
}

export const ChildrenAccordionNew = ({
  isBeneficiary,
  isConyuge,
  isMancomuno,
  isApoderado,
  information,
  title,
}: ChildrenAccordionProps) => {


  const isCoincidenceInspectorResult = Object.values(
    information.holder.inspectorResult
  ).some((value) => value === true);

  const isCoincidenceGoogleResult = Object.values(
    information.holder.searchResult).some(
    (value) => value === true
  );

  return (
        <Accordion className="!shadow-none">
          <AccordionSummary
            className={`flex items-center justify-between rounded-[10px] mt-3 ${
              isConyuge ? "!bg-[#E7F0FF]" :
                        ( isBeneficiary ? "!bg-[#E7F0FF]" : "!bg-[#E7F0FF]")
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
            <PersonalDataInformation
              foreign={information.holder.foreign}
              personalData={information.holder.personalData}
              descriptionDocument={information.holder.documentTypeDescription}
              isMain={false}
            />

            {/* Solo se muestra si NO es beneficiario NI cónyuge */}
            {!isBeneficiary && !isConyuge && !isApoderado  && (
              <SearchResultBox
                title="regimen"
                isConyuge={isConyuge}
                TypeDocument={information.holder.documentType}
                searchResult={information.holder}
                arrayBase={REGIMEN_INFORMATION}
              />
            )}

            <SearchResultBox
              title="google"
              isConyuge={false}
              TypeDocument={information.holder.documentType}
              searchResult={information.holder.searchResult}
              arrayBase={GOOGLE_INFORMATION}
            />
            <SearchResultBox
              title="inspektor"
              isConyuge={false}
              TypeDocument={information.holder.documentType}
              searchResult={information.holder.inspectorResult}
              arrayBase={INSPECTOR_INFORMATION}
            />
            <SearchResultBox
              title="sentinel"
              isConyuge={false}
              TypeDocument={information.holder.documentType}
              searchResult={information.holder.sentinelResult}
              arrayBase={SENTINEL_INFORMATION}
            />

            <div className="flex flex-col gap-5 mt-5">
              {information?.spouse?.holder && (
                <ChildrenAccordionNew
                  isBeneficiary={false}
                  isConyuge={true}
                  isMancomuno={false}
                  isApoderado={false}
                  information={information.spouse}
                  title={"CÓNYUGE"}
                  key={0}
                />
              )}

              {information?.beneficiaries && (
                <BeneficiaryAcordionNew
                  isApoderado={false}
                  title="BENEFICIARIOS"
                  beneficiary={information.beneficiaries}
                  isBeneficiary={true}
                  isMancomuno={false}
                />
              )}
            </div>
          </AccordionDetails>
        </Accordion>

  );
};
