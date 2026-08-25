import { useQuery } from "@tanstack/react-query";
import { IGetListRequirementsJuridicalResponseFormat } from "modules/customer-registration/interface/response/get-list-requirements-juridica";
import { getMultipleFiles } from "modules/customer-registration/registration-card/natural-person/modules/statement-source-funds/service/source-funds.service";

export interface DocumentBlob {
  code: string;
  requirementKey: string;
  name: string;
  url: string;
}

export const useLoadDocumentsJuridica = (
  sectionsData?: IGetListRequirementsJuridicalResponseFormat[],
  company?: string,
  clientCode?: string,
) => {
  const requirements =
    sectionsData?.flatMap((section) => section.requirements).filter(
      (requirement) => Boolean(requirement.requirementKey?.trim()),
    ) ?? [];

  const { data: documents = [] } = useQuery({
    queryKey: [
      "list-documents-juridical-files",
      company,
      clientCode,
      requirements.map((requirement) => requirement.requirementKey).join("|"),
    ],
    queryFn: async () => {
      const results = await Promise.all(
        requirements.map(async (requirement) => {
          const response = await getMultipleFiles({
            companyCode: company!,
            clientCode: clientCode!,
            nameFile: requirement.requirementKey,
          });

          return response.data.map((url) => ({
            code: requirement.requirementCode.toString(),
            requirementKey: requirement.requirementKey,
            name: extractFileName(url),
            url,
          }));
        }),
      );

      return results.flat();
    },
    enabled: Boolean(company && clientCode) && requirements.length > 0,
    initialData: [],
  });

  return documents;
};

function extractFileName(path: string): string {
  if (!path) return "Documento";
  
  const parts = path.split("/");
  const fileName = parts[parts.length - 1];
  
  return fileName && fileName.length > 0 ? fileName : "Documento";
}
