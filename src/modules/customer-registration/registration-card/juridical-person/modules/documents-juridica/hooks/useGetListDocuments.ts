import { useQuery } from "@tanstack/react-query";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useState } from "react";
import { postRequirementCustomerDocuments } from "modules/customer-registration/services/services-customer-card.service";
import { RequirementFormat, IGetListRequirementsJuridicalResponseFormat } from "modules/customer-registration/interface/response/get-list-requirements-juridica";
import { useInvestmentDataStore } from "../../investment-data-juridical/store/useInvestmentDataStore";

export const useGetListDocuments = () => {
  const company = useCompanyStore((state) => state.company);
  const clientCode = useClientRegisterStore((state) => state.clientCode);
  const isInvestmentDataCompleted = useInvestmentDataStore((state) => state.isCompleted);
  
  const [childsAccordeon, setChildsAccordeon] = useState<RequirementFormat[]>([]);
  const [isLoadingRequirements, setIsLoadingRequirements] = useState(false);

  const { data: sectionsData, isFetching: isFetchingListDocuments } = useQuery({
    queryKey: ["list-documents-juridical", company, clientCode],
    queryFn: async () => {
      const response = await postRequirementCustomerDocuments({
        codEmpresa: company,
        codCliente: clientCode,
        tipoCliente: "2",
      });

      const sortedGroups = [...(response.data.listaAgrupada ?? [])].sort(
        (a, b) =>
          (a.requisitos?.[0]?.seccion ?? 0) - (b.requisitos?.[0]?.seccion ?? 0),
      );

      const formattedSections: IGetListRequirementsJuridicalResponseFormat[] =
        sortedGroups.map((group, groupIndex) => ({
          section: group.seccion,
          requirements: group.requisitos
            .map((req, requirementIndex) => {
              const requirementIdentifier =
                req.clave?.trim() || req.tipoDocumento?.trim() || "";

              const baseTitle = req.descripcionCorta || req.descripcion;
              return {
                requirementCode: req.codigoRequisito,
                requirementKey: requirementIdentifier,
                requisiteType: requirementIdentifier,
                title: baseTitle,
                description: req.descripcion,
                order: req.orden,
                sectionId: groupIndex + 1 + requirementIndex,
                attachmentPath: req.pathAdjunto || "",
                attachmentDate: req.fechaAdjunto,
                isEditable: req.esEditable,
                isActive: req.activo,
                isOptional: req.opcional ?? false,
              };
            })
            .sort((a, b) => a.order - b.order),
        }));

      const allRequirements = formattedSections.flatMap(s => s.requirements);
      setChildsAccordeon(allRequirements);
      setIsLoadingRequirements(true);
      return formattedSections;
    },
    enabled: Boolean(company && clientCode && isInvestmentDataCompleted),
  });

  return {
    sectionsData,
    isFetchingListDocuments,
    childsAccordeon,
    setChildsAccordeon,
    setIsLoadingRequirements,
    isLoadingRequirements,
  };
};
