import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useMemo, useState } from "react";
import { getRequirementsCompliancePJ } from "../compliance-plaft/service/customer-information.service";
import { buildRequirementsPlaftJuridicalData } from "../compliance-plaft/ui/components/requirements-plaft-juridical/mock";
import {
  BeneficiaryRequirement,
  RequirementSection,
} from "../compliance-plaft/ui/components/requirements-plaft-juridical/types";
import { useDownloadCardInformation } from "../compliance-plaft/hooks/useDownloadCardInformation";
import { ICardPlaftInformation } from "../compliance-plaft/interface/download-card-information.interface";
import { useObserveCustomer } from "./useObserveCustomer";
import { getFilesApprovedCompliance } from "../service/compliance.service";

export type RequirementsJuridicalSectionKey =
  | "holder"
  | "beneficiaries"
  | "relatedNatural"
  | "relatedJuridical"
  | "representatives";

type RequirementsJuridicalAccordionSection =
  | {
      key: RequirementsJuridicalSectionKey;
      title: string;
      hasConflict?: boolean;
      type: "requirements";
      sections: RequirementSection[];
    }
  | {
      key: RequirementsJuridicalSectionKey;
      title: string;
      hasConflict?: boolean;
      type: "cards";
      cards: BeneficiaryRequirement[];
    };

export const useRequirementsJuridical = () => {
  const {
    setShowRequeriments,
    customer,
    openObservationPage,
    isOpenModalApproveCompliance,
    onOpenModalApproveCompliance,
    onCloseModalApproveCompliance,
    isOpenModalFileApproved,
    onOpenModalFileApproved,
    onCloseModalFileApproved,
  } = useConsultCard();

  const { onObserveCustomer } = useObserveCustomer();

  const [expandedSections, setExpandedSections] = useState<
    RequirementsJuridicalSectionKey[]
  >(["holder"]);

  const {
    data: requirementsCompliancePJ,
    isFetching: isFetchingRequirementsCompliancePJ,
  } = useQuery({
    queryKey: [
      "requirements-compliance-pj",
      customer.company,
      customer.accountCode,
    ],
    queryFn: () =>
      getRequirementsCompliancePJ(customer.company, customer.accountCode),
  });

  const { onDownloadCardInformation,modalPDF,pdfUrl } = useDownloadCardInformation();

  const { data: files } = useQuery({
    queryKey: ["customer-files-approved", { customer }],
    queryFn: async () => {
      if (!customer) return null;
      const response = await getFilesApprovedCompliance({
        codCliente: customer.accountCode.toString(),
        codEmpresa: customer.company.toString(),
      });
      return response.data;
    },
  });

  const openObservations = async () => {
    await onObserveCustomer({
      company: customer.company,
      customerCode: customer.accountCode.toString(),
    }).then(() => {
      setShowRequeriments(false);
      openObservationPage(customer);
    });
  };

  const requirementsPlaftJuridicalData = useMemo(() => {
    if (!requirementsCompliancePJ?.data) return null;

    return buildRequirementsPlaftJuridicalData(requirementsCompliancePJ.data);
  }, [requirementsCompliancePJ?.data]);

  const {
    customerCode = "",
    customerName = "",
    holderHasConflict = false,
    holderSections = [],
    beneficiaries = [],
    relatedNatural = [],
    relatedJuridical = [],
    representatives = [],
    collapsedSections = [],
  } = requirementsPlaftJuridicalData ?? {};

  const toggleSection = useCallback(
    (section: RequirementsJuridicalSectionKey) => {
      setExpandedSections((currentSections) =>
        currentSections.includes(section)
          ? currentSections.filter(
              (currentSection) => currentSection !== section,
            )
          : [...currentSections, section],
      );
    },
    [],
  );

  const isSectionExpanded = useCallback(
    (section: RequirementsJuridicalSectionKey) =>
      expandedSections.includes(section),
    [expandedSections],
  );

  const accordionSections = useMemo<RequirementsJuridicalAccordionSection[]>(
    () =>
      [
        {
          key: "holder",
          title: "TITULAR",
          hasConflict: holderHasConflict,
          type: "requirements",
          sections: holderSections,
        },
        {
          key: "beneficiaries",
          title: "BENEFICIARIOS",
          hasConflict: beneficiaries.some((item) => item.hasConflict),
          type: "cards",
          cards: beneficiaries,
        },
        {
          key: "relatedNatural",
          title: "RELACIONADO Y VINCULADOS AL CLIENTE - PERSONA NATURAL",
          hasConflict: relatedNatural.some((item) => item.hasConflict),
          type: "cards",
          cards: relatedNatural,
        },
        {
          key: "relatedJuridical",
          title: "RELACIONADO Y VINCULADOS - PERSONA JURIDICA",
          hasConflict: relatedJuridical.some((item) => item.hasConflict),
          type: "cards",
          cards: relatedJuridical,
        },
        {
          key: "representatives",
          title: "REPRESENTANTES",
          hasConflict: representatives.some((item) => item.hasConflict),
          type: "cards",
          cards: representatives,
        },
      ] as RequirementsJuridicalAccordionSection[],
    [
      holderSections,
      holderHasConflict,
      beneficiaries,
      relatedNatural,
      relatedJuridical,
      representatives,
    ],
  );

  const handleDownloadCardInformation = () => {
    if (!customer) return;
    onDownloadCardInformation({
      documentNumber: customer.documentNumber.toString(),
      documentType: customer.documentType.toString(),
      customerCode: customer.accountCode.toString(),
      companyCode: customer.company,
      mode: "D",
    });
  };

  return {
    setShowRequeriments,
    isFetchingRequirementsCompliancePJ,
    accordionSections,
    expandedSections,
    toggleSection,
    isSectionExpanded,
    customerCode,
    customerName,
    collapsedSections,
    handleDownloadCardInformation,
    modalPDF,
    pdfUrl,
    customer,
    openObservations,
    files,
    isOpenModalApproveCompliance,
    onOpenModalApproveCompliance,
    onCloseModalApproveCompliance,
    isOpenModalFileApproved,
    onOpenModalFileApproved,
    onCloseModalFileApproved,
  };
};
