import { useRouter } from "next/navigation";
import { useStatementSourceFundsStore } from "../registration-card/natural-person/modules/statement-source-funds/store/useStatementSourceFundsStore";
import { useGetExtraCardsLinks } from "./useGetExtraCardsLinks";
import { useSteps } from "./useSteps";
import { useModal } from "@global/hooks/useModal";
import { CompanyType } from "@global/constants/enums";
import { useMutation } from "@tanstack/react-query";
import { verifyUpdateFile } from "../services/customer-registration.service";
import {
  sendDocumentKeynuaMultiService,
  sendDocumentsKeynuaService,
} from "../services/services-customer-card.service";
import { IVerifyUpdateFile } from "../interface/verify-update-file.interface";
import { useCompanyStore } from "../registration-card/company-type/store/useCompanyStore";
import { useClientRegisterStore } from "../store/useClientRegisterStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useActionCardStore } from "../store/useActionCardStore";
import { useGeneralDataPersonStore } from "../registration-card/natural-person/modules/holder-data/store/useGeneralDataPersonStore";
import { useExtraCardBodyStore } from "../registration-card/natural-person/modules/extra-card-data/store/useBodyExtraCardStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useTypePersonStore } from "../registration-card/person-type/store/useTypePersonStore";
import { useMultiCompanyStore } from "../registration-card/juridical-person/modules/investment-data-juridical/store/useMultiCompanyStore";
import { useInvestmentDataStore } from "../registration-card/juridical-person/modules/investment-data-juridical/store/useInvestmentDataStore";
import { generateFichaJuridical } from "../services/jurical-person.service";
import { useSignatureStore } from "../registration-card/juridical-person/modules/documents-juridica/store/useSignatureStore";

export const useEndRegister = () => {
  const { dataExtraCompanies, isFetchindExtraCompanies } =
    useGetExtraCardsLinks();

  const { resetAllInitialStores } = useSteps();



  const company = useCompanyStore((state) => state.company);
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const typePerson = useTypePersonStore(
    (state) => state.initialValues.typePerson,
  );
  const dataGeneralPerson = useGeneralDataPersonStore(
    (state) => state.initialValues,
  );
  const dataSourceStatement = useStatementSourceFundsStore(
    (state) => state.initialValues,
  );
  const user = useAuthStore((state) => state.user);
  const actionCard = useActionCardStore((state) => state.actionCard);
  const bodyExtraCard = useExtraCardBodyStore((state) => state.extraCardBody);
  const modalCardSaf = useModal();
  const setLoader = useLoaderStore((state) => state.setLoader);
  const signatureJuridical = useSignatureStore((state) => state.selectedSignature);
  

  const sourceFunds = useStatementSourceFundsStore(
    (state) => state.initialValues,
  );

  const confirmationRut = useInvestmentDataStore(
    (state) => state.initialValues.confirmationRut,
  );

  const router = useRouter();
  const backStep = router.back

  const { cards } = dataExtraCompanies;

  const isMultipleCompany = useMultiCompanyStore(
    (state) => state.hasMultiCompany,
  );


  const OTHER_COMPANY_JURIDICA =
    isMultipleCompany === "1"
      ? company === CompanyType.SAF
        ? CompanyType.SAB
        : CompanyType.SAF
      : "";

  const COMPANY_CODES =
    isMultipleCompany === "1" ? [company, OTHER_COMPANY_JURIDICA] : [company];

  const cardsSAB = cards.filter((card) => card.company === CompanyType.SAB);
  const cardsSAF = cards.filter((card) => card.company === CompanyType.SAF);
  const cardsST = cards.filter((card) => card.company === CompanyType.ST);

  const { mutateAsync } = useMutation({
    mutationFn: () => {
      setLoader(true);
      const body = {
        companyCode: company,
        customerCode: customerCode,
        documentType: dataGeneralPerson.docType,
        documentNumber: dataGeneralPerson.docNumber,
        user: user,
        isRut: dataSourceStatement.hasRUT === "1" ? "S" : "N",
        signatureType: dataSourceStatement.typeSignature,
        operationNotification: "N",
        isException: dataSourceStatement.exception === "1" ? "S" : "N",
        exceptionReason: dataSourceStatement.typeException,
        exceptionReasonDescription: dataSourceStatement.otherException,
        isMultiCompany:
          dataSourceStatement.registerOtherCompany === "1" ? "S" : "N",
        extraEmployeeCode: null,
      };
      console.log("📦 Body enviado a Keynua:", body);

      // Si NO es tipo de persona 1, usar otro método (por implementar)
      if (typePerson !== "1") {
        return generateFichaJuridical({
          codigoCliente: customerCode,
          codigosEmpresas: COMPANY_CODES,
          empresaPrincipal: company,
          requireRUT: confirmationRut === "1",
        })
      }

      const isMultiCompany = dataSourceStatement.registerOtherCompany === "1";

      console.log(`🏢 MULTIEMPRESA: ${isMultiCompany ? "SI" : "NO"}`);

      return isMultiCompany
        ? sendDocumentKeynuaMultiService(bodyExtraCard)
        : sendDocumentsKeynuaService(body);
    },
    onSuccess: () => {
      console.log("✅ Documentos enviados correctamente");
      resetAllInitialStores();
      router.push("/intranet/clientes/gestion-clientes");
    },
    onError: (error) => {
      console.error("❌ Error al enviar documentos:", error);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const sendDocumentKeynua = async () => {
    await mutateAsync();
  };
  const backToStart = async () => {
    /*if (actionCard === "update") {
      await mutateAsync({
        codigoCliente: +customerCode,
        codigoEmpresa: +company,
        usuario: user,
      });
      return;
    }*/

    router.push("/intranet/clientes/gestion-clientes");
    resetAllInitialStores();
  };

  return {
    dataGeneralPerson,
    user,
    company,
    customerCode,
    dataExtraCompanies,
    isFetchindExtraCompanies,
    sourceFunds,
    sendDocumentKeynua,
    backToStart,
    modalCardSaf,
    cardsSAB,
    cardsSAF,
    cardsST,
    actionCard,
    bodyExtraCard,
    signatureJuridical,
    typePerson,
    backStep
  };
};
