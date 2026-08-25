import { ArrowDownIcon, CheckboxRedIcon, CheckWhiteIcon, FileIcon } from "@global/icons";
import { Accordion, AccordionDetails, AccordionSummary, TableRow } from "@mui/material";

import { PersonalDataInformation } from "./PersonalDataInformation";
import { SearchResultBox } from "./SearchResult";
import {
  GOOGLE_INFORMATION,
  INSPECTOR_INFORMATION,
  REGIMEN_INFORMATION,
  SENTINEL_INFORMATION,
} from "../../constant";
import { Owner } from "../../interface/customer-requirement.interface.new";
import { useState } from "react";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { ChildrenAccordionNew } from "./ChildrenAccordionNew";
import { BeneficiaryAcordionNew } from "./BeneficiaryAcordionNew";

interface HolderAcordionProps {
  owner: Owner;
}

export const HolderAcordionNew = ({ owner }: HolderAcordionProps) => {

  const {
    googleFiles,
    modalGoogleFiles,
  } = useConsultCard();

  const [isExpanded, setIsExpanded] = useState(true);

  const isCoincidenceInspectorResult = Object.values(
    owner.holder.inspectorResult
  ).some((value) => value === true);

  const isCoincidenceGoogleResult = Object.values(
    owner.holder.searchResult).some(
    (value) => value === true
  );

  const isRegimen = owner.holder.regLaboralFlag !== "1";

  return (
    <Accordion expanded={isExpanded} className="!shadow-none" onChange={() => setIsExpanded(!isExpanded)}>
      {modalGoogleFiles.open && (
        <CustomModal onClose={modalGoogleFiles.closeModal} open={modalGoogleFiles.open}>
          <div onClick={modalGoogleFiles.closeModal}>
            <h1 className="text-center text-lg font-semibold mb-4" style={{color: 'black'}}>Capturas de Google</h1>
          </div>
          <CustomTableContainer classNameTable="table-auto" data={googleFiles}>
            <CustomTableHead>
              <TableRow>
                <CustomTableCell>URL</CustomTableCell>
                <CustomTableCell>Fecha</CustomTableCell>
                <CustomTableCell>Captura</CustomTableCell>
              </TableRow>
            </CustomTableHead>
            <CustomTableBody>
              {googleFiles.map((row) => (
                <TableRow key={row.code + row.route}>
                  <CustomTableCell sx={{maxWidth: '350px'}}>
                    <a
                      href={row.uri}
                      target="_blank">{row.uri}</a>
                  </CustomTableCell>
                  <CustomTableCell>
                    {row.date}
                  </CustomTableCell>
                  <CustomTableCell>
                    <a
                      href={row.route}
                      target="_blank" className="flex items-center gap-2">
                        <FileIcon className="text-blue-400" />
                      </a>
                  </CustomTableCell>
                </TableRow>
              ))}
            </CustomTableBody>
          </CustomTableContainer>
        </CustomModal>
      )}
      <AccordionSummary
        className="!bg-[#C9DDFF] flex items-center justify-between rounded-[10px] mt-3"
        expandIcon={<ArrowDownIcon className="text-blue-400 text-[34px]" />}
        sx={{
          flexDirection: "row-reverse",
        }}
      >
        <div className="flex items-center justify-between ml-4 w-full">
          <span className="text-blue-400 text-lg font-normal">TITULAR</span>

          {isCoincidenceGoogleResult || isCoincidenceInspectorResult || isRegimen ? (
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
          foreign={owner.holder.foreign}
          personalData={owner.holder.personalData}
          descriptionDocument={owner.holder.documentTypeDescription}
        />

         <SearchResultBox
          title="regimen"
          isConyuge={false}
          TypeDocument={owner.holder.documentType}
          searchResult={owner.holder}
          arrayBase={REGIMEN_INFORMATION}
        />

        <SearchResultBox
          title="google"
          isConyuge={false}
          TypeDocument={owner.holder.documentType}
          searchResult={owner.holder.searchResult}
          arrayBase={GOOGLE_INFORMATION}
        />
        <SearchResultBox
          title="inspektor"
          isConyuge={false}
          TypeDocument={owner.holder.documentType}
          searchResult={owner.holder.inspectorResult}
          arrayBase={INSPECTOR_INFORMATION}
        />
        <SearchResultBox
          title="sentinel"
          isConyuge={false}
          TypeDocument={owner.holder.documentType}
          searchResult={owner.holder.sentinelResult}
          arrayBase={SENTINEL_INFORMATION}
        />

       

          <div className="flex flex-col gap-5 mt-5">
             {owner?.spouse?.holder && (
             <ChildrenAccordionNew
                 isApoderado={false}
                 isBeneficiary={false}
                 isConyuge={true}
                 isMancomuno={false}
                 information={owner.spouse}
                 title={"CÓNYUGE"}
                 key={0}
              />
            )}

            {owner?.beneficiaries && (
              <BeneficiaryAcordionNew
                isBeneficiary={true}
                isMancomuno={false}
                isApoderado={false}
                title="BENEFICIARIOS"
                beneficiary={owner.beneficiaries}
              />
            )}

          </div>
      
        
      </AccordionDetails>
    </Accordion>
  );
};
