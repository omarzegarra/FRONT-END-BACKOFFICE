import { useForm } from "react-hook-form";
import {
  GeneralDataJuridical,
  generalDataJuridicalSchema,
} from "../schemas/general-data-juridical.schema";
import { GENERAL_DATA_JURIDICAL_DEFAULT_VALUES } from "modules/customer-registration/registration-card/juridical-person/const";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { useGetTypesAccountJurical } from "modules/customer-registration/registration-card/juridical-person/hooks/useGetTypesAccount";
import { useDataSunatByRuc } from "modules/customer-registration/hooks/customer-registration/useDataSunatByRuc";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocationData } from "modules/customer-registration/hooks/customer-registration/useLocationData";
import { useGetTaxSituationType } from "modules/customer-registration/hooks/customer-registration/useGetTaxSituationType";
import { useGetTaxpayerStatusType } from "modules/customer-registration/hooks/customer-registration/useGetTaxpayerStatusType";
import { useGetContributingStateType } from "modules/customer-registration/hooks/customer-registration/useGetContributingStateType";
import { useGetCompanyPurpose } from "modules/customer-registration/hooks/customer-registration/useGetCompanyPurpose";
import { useGetSourceFundsExtraCard } from "modules/customer-registration/registration-card/natural-person/modules/extra-card-data/hooks/useGetSourceFundsExtraCard";
import { useRequerimentsGeneralData } from "modules/customer-registration/registration-card/natural-person/hooks/useRequerimentsGeneralData";
import { useQuestionOptionsInvestorProfile } from "modules/customer-registration/hooks/customer-registration/useQuestionOptionsInvestorProfile";
import { toast } from "react-toastify";
import {
  registerInvestorProfileData,
  registerJuridicalActivityData,
  registerJuridicalContactData,
  registerJuridicalPersonalData,
} from "modules/customer-registration/services/jurical-person.service";
import { IRegisterJuridicalPersonalDataBody } from "modules/customer-registration/interface/register-juridical-person-data.interface";
import { useMutation } from "@tanstack/react-query";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useTypePersonStore } from "modules/customer-registration/registration-card/person-type/store/useTypePersonStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useCoriliLinkageAccountStore } from "modules/customer-registration/registration-card/person-type/store/useCoriliLinkageAccount";
import { useTypeClientStore } from "modules/customer-registration/registration-card/client-type/store/useTypeClientStore";
import { IRegisterJuridicalActivityDataBody } from "modules/customer-registration/interface/register-juridical-activity-data.interface";
import { IRegisterJuridicalContactDataBody } from "modules/customer-registration/interface/register-juridical-contact-data.interface";
import { IRegisterInvestorProfileDataBody } from "modules/customer-registration/interface/investor-profile-data.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { formatJuridicalFullAdapter } from "../adapters";
import { CompanyType, CountryCode, DocType } from "@global/constants/enums";
import { DOC_TYPE_LENGTH } from "@global/constants/validation";
import { useGeneralDataJuridicalStore } from "../store/useGeneralDataJuridicalStore";
import { useGetListDocumentTypesJuridical } from "modules/customer-registration/registration-card/juridical-person/hooks/useGetListDocumentTypesJuridical";
import { useGetListRixProfile } from "modules/customer-registration/registration-card/juridical-person/hooks/useGetListRixProfile";
import { useGetCustomerJuridicalByCompany } from "modules/customer-registration/hooks/useGetCustomerJuridicalByCompany";

// Longitud mínima para "OTRO T.DOC" (alineado con el schema del titular jurídico)
const OTHER_DOC_MIN_LENGTH = 2;

// Determina si el número de documento está completo según su tipo, para recién
// entonces consultar la información de la persona (no solo para RUC).
const isOwnerDocNumberComplete = (docType: string, value: string) => {
  const length = value?.length ?? 0;

  switch (docType) {
    case DocType.DNI:
      return length === DOC_TYPE_LENGTH[DocType.DNI].length;
    case DocType.RUC:
      return length === DOC_TYPE_LENGTH[DocType.RUC].length;
    case DocType.CE:
      return (
        length >= DOC_TYPE_LENGTH[DocType.CE].min &&
        length <= DOC_TYPE_LENGTH[DocType.CE].max
      );
    case DocType.PASSPORT:
      return (
        length >= DOC_TYPE_LENGTH[DocType.PASSPORT].min &&
        length <= DOC_TYPE_LENGTH[DocType.PASSPORT].max
      );
    default:
      return length >= OTHER_DOC_MIN_LENGTH;
  }
};

export const useGeneralDataJuridical = () => {
  const setInitialValues = useGeneralDataJuridicalStore((s) => s.setInitialValues);
  const setIsCompleted = useGeneralDataJuridicalStore((s) => s.setIsCompleted);
  const isCompleted = useGeneralDataJuridicalStore((s) => s.isCompleted);
  const initialValues = useGeneralDataJuridicalStore((s) => s.initialValues);

  const form = useForm<GeneralDataJuridical>({
    defaultValues: initialValues,
    resolver: yupResolver(generalDataJuridicalSchema),
    mode: "all",
  });

  const { nextStep } = useSteps();
  const { company, typeProduct } = useRequerimentsGeneralData();

  const typeClientST = useTypeClientStore(
    (state) => state.initialValues.typeClient,
  );
  const clientCode = useClientRegisterStore((state) => state.clientCode);
  const setClientCode = useClientRegisterStore(
    (state) => state.setInitialValues,
  );
  const userCode = useAuthStore((state) => state.code);
  const userName = useAuthStore((state) => state.user);
  const customerType = useTypePersonStore(
    (state) => state.initialValues.typePerson,
  );

  const corilLinkage = useCoriliLinkageAccountStore(
    (state) => state.initialValues,
  );

  const setLoader = useLoaderStore((state) => state.setLoader);


  const { data: accountsData } = useGetTypesAccountJurical();
  const {
    countriesData,
    departmentsData,
    districtData,
    provincesData,
    setInitialUbigeoValues,
  } = useLocationData({
    departmentId: form.watch("department"),
    provinceId: form.watch("province"),
    districtId: form.watch("district"),
    countryId: form.watch("inscriptionCountry"),
    setValue: form.setValue,
  });

  const { onDataSunatByRuc, isPendingDataSunatByRuc } = useDataSunatByRuc();
  const { data: taxSituations } = useGetTaxSituationType();
  const { data: taxpayersStates } = useGetTaxpayerStatusType();
  const { data: contributingStates } = useGetContributingStateType();
  const { data: companyPurposes } = useGetCompanyPurpose();
  const { listRixProfile } = useGetListRixProfile();
  const {documentTypesJuridical} = useGetListDocumentTypesJuridical()

  const { dataInvestoProfile = [], isFetchingInvestorProfile } =
    useQuestionOptionsInvestorProfile("2");

  const isFirstRender = useRef(true);
  const lastSunatLookupKey = useRef("");
  const lastResetLookupKey = useRef("");
  const lastQueriedKey = useRef("");
  const watchDocNumber = form.watch("documentNumber");
  const watchDocType = form.watch("documentType");
  const [isDisabledFields, setIsDisabledFields] = useState(false);


  const {onGetJuridicalPerson, juridicalData} = useGetCustomerJuridicalByCompany()

  const getSunatData = useCallback(async () => {
    if (watchDocNumber.length === 11 && watchDocType === "6") {
      const data = await onDataSunatByRuc(watchDocNumber);
      form.setValue("socialReason", data.socialReason, {
        shouldValidate: true,
      });
      // Con RUC y respuesta de SUNAT, el país de constitución es Perú por defecto.
      form.setValue("constitutionCountry", CountryCode.PERU, {
        shouldValidate: true,
      });
      form.setValue("inscriptionCountry", data.country, {
        shouldValidate: true,
      });
      form.setValue("department", data.department, { shouldValidate: true });
      form.setValue("province", data.province, { shouldValidate: true });
      form.setValue("district", data.district, { shouldValidate: true });
      form.setValue("address", data.address, { shouldValidate: true });
      form.setValue("taxpayerState", data.status.charAt(0), { shouldValidate: true });
      form.setValue("taxpayerCondition", data.condition.charAt(0), { shouldValidate: true });
      form.setValue("commercialName", data.commercialName, { shouldValidate: true });
      form.setValue("startActivityDate", data.startActivityDate, { shouldValidate: true });
      form.setValue("economicActivity", data.economicActivity, { shouldValidate: true });
      form.setValue("developmentCountry", data.developmentCountry, { shouldValidate: true });

      setInitialUbigeoValues(
        data.department,
        data.province,
        data.district,
        data.country,
      );
      setIsDisabledFields(true);
    }
  }, [
    form,
    watchDocNumber,
    watchDocType,
    onDataSunatByRuc,
    setInitialUbigeoValues,
  ]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (!watchDocType || !watchDocNumber || !company) return;
    if (isCompleted) return;
    if (!isOwnerDocNumberComplete(watchDocType, watchDocNumber)) return;

    const lookupKey = `${watchDocType}-${watchDocNumber}-${company}`;
    if (lastQueriedKey.current === lookupKey) return;

    // Debounce: esperamos a que el usuario deje de escribir antes de consultar,
    // útil sobre todo para documentos de longitud variable (OTRO, C.E., pasaporte).
    const debounceId = setTimeout(() => {
      lastQueriedKey.current = lookupKey;

      onGetJuridicalPerson({
        tipoDoc: watchDocType,
        nroDoc: watchDocNumber,
        codigoEmpresa: company,
      });
    }, 800);

    return () => clearTimeout(debounceId);

  }, [watchDocNumber, watchDocType, company, onGetJuridicalPerson, isCompleted]);


  useEffect(() => {
    const status = juridicalData?.status;
    const lookupKey = `${watchDocType}-${watchDocNumber}-${company}`;

    if (!status) return;

    if (status === 200) {
      if (lastResetLookupKey.current === lookupKey) return;
      if (
        initialValues.documentType !== watchDocType ||
        initialValues.documentNumber !== watchDocNumber
      ) {
        return;
      }

      lastResetLookupKey.current = lookupKey;
      setInitialUbigeoValues(
        initialValues.department,
        initialValues.province,
        initialValues.district,
        initialValues.inscriptionCountry,
      );
      form.reset(initialValues);
      form.setValue("riskLevel", initialValues.riskLevel.split("-")[1], { shouldValidate: true });
      return;
    }

    if (status === 404 && watchDocType === "6") {
      if (lastSunatLookupKey.current === lookupKey) return;

      lastSunatLookupKey.current = lookupKey;
      getSunatData();
      return;
    }

    // Documento no registrado y distinto de RUC: es un cliente nuevo,
    // se completarán los datos manualmente sin mostrar error.
    if (status === 404) return;

    toast.error(
      juridicalData?.data?.message || "No se pudo recuperar la persona jurídica",
    );
  }, [
    juridicalData,
    getSunatData,
    watchDocType,
    watchDocNumber,
    company,
    form,
    initialValues,
  ]);

  useEffect(() => {
    form.setValue("company", company, { shouldValidate: true });
  }, [company, form]);

  // Si no se selecciona un motivo de TIN, limpiamos la descripción asociada.
  // Además revalidamos el número de TIN: al elegir un motivo deja de ser
  // obligatorio, por lo que el mensaje "Campo requerido" debe desaparecer
  // (yup no rastrea esa dependencia entre campos por sí solo).
  const watchTinIndicator = form.watch("tinIndicator");
  useEffect(() => {
    if (!watchTinIndicator) {
      form.setValue("tinDescription", "", { shouldValidate: true });
    }
    form.trigger("tinNumber");
  }, [watchTinIndicator, form]);

  // Al cambiar el país de constitución (acción del usuario), limpiamos los
  // campos de Declaración de Residencia Fiscal para no arrastrar valores de un
  // país anterior. Usamos la suscripción de RHF y filtramos por type === "change"
  // para no interferir con cargas/resets programáticos del formulario.
  useEffect(() => {
    const subscription = form.watch((_value, { name, type }) => {
      if (name === "constitutionCountry" && type === "change") {
        form.setValue("tinNumber", "", { shouldValidate: false });
        form.setValue("tinIndicator", "", { shouldValidate: false });
        form.setValue("tinDescription", "", { shouldValidate: false });
        form.clearErrors(["tinNumber", "tinIndicator", "tinDescription"]);
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

  useEffect(() => {
    form.setValue("typeProduct", typeProduct, { shouldValidate: true });
  }, [typeProduct, form]);

  const { mutateAsync: registerGeneralData } = useMutation({
    mutationFn: (body: IRegisterJuridicalPersonalDataBody) => {
      return registerJuridicalPersonalData(body);
    },
    onSuccess: (data) => {
     const newClientCode = String(data.data.codCliente);
      setClientCode(newClientCode);
    },
  });

  const { mutateAsync: registerActivityData } = useMutation({
    mutationFn: (body: IRegisterJuridicalActivityDataBody) => {
      return registerJuridicalActivityData(body);
    },
  });

  const { mutateAsync: registerInvestorProfile } = useMutation({
    mutationFn: async (data: IRegisterInvestorProfileDataBody) => {
      return await registerInvestorProfileData(data);
    },
  });

  const { mutateAsync: registerContactData } = useMutation({
    mutationFn: (body: IRegisterJuridicalContactDataBody) => {
      return registerJuridicalContactData(body);
    },
  });

  const executeJuridicalRegistration = async (
    formatData: ReturnType<typeof formatJuridicalFullAdapter>,
  ) => {
    try {
      setLoader(true);
      const generalDataResp = await registerGeneralData(formatData.generalData);

      const updatedClientCode = String(generalDataResp.data.codCliente);

      await registerActivityData({
        ...formatData.activityData,
        codigoCliente: updatedClientCode,
      });

      if (company === CompanyType.SAF || company === CompanyType.SAB) {
        await registerInvestorProfile({
          ...formatData.investorProfileData,
          codCliente: updatedClientCode,
        });
      }

      await registerContactData({
        ...formatData.contactData,
        codigoCliente: updatedClientCode,
      });

      toast.success("Todos los datos registrados correctamente");
      return true;
    } catch (error: any) {
      toast.error(error.message || "Error al registrar los datos");
      return false;
    } finally {
      setLoader(false);
    }
  };

  // Cuando la validación del formulario falla al dar "Continuar", avisamos al
  // usuario y llevamos la vista al primer campo obligatorio sin completar
  // (resaltado en rojo), ya que suelen quedar fuera de la pantalla visible.
  const onInvalid = () => {
    toast.error("Complete los campos obligatorios resaltados en rojo");

    if (typeof document === "undefined") return;

    setTimeout(() => {
      const firstError = document.querySelector(
        '[aria-invalid="true"], .text-red-500',
      );
      firstError?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  };

  // Campos obligatorios que dependen de la empresa/producto. El schema los marca
  // con `.when("company"/"typeProduct")`, pero esos valores se inyectan al
  // formulario de forma asíncrona (useEffect + setValue), por lo que el resolver
  // puede evaluarlos vacíos y dar el formulario por válido. Aquí revalidamos con
  // los valores autoritativos del store (los mismos que deciden qué secciones se
  // muestran), garantizando el bloqueo y el resaltado en rojo.
  const getMissingCompanyFields = (data: GeneralDataJuridical) => {
    const missing: (keyof GeneralDataJuridical)[] = [];

    // SAB: "Perfil de riesgo" (nivel de riesgo) es obligatorio. Validamos que el
    // valor exista realmente entre las opciones disponibles: un valor residual
    // que no coincide con ninguna opción deja el select en blanco pero pasaría un
    // simple chequeo de "no vacío".
    if (company === CompanyType.SAB) {
      const riskOptions = (listRixProfile ?? []).map((option) =>
        String(option.value),
      );
      const isValidRiskLevel =
        riskOptions.length > 0
          ? riskOptions.includes(String(data.riskLevel ?? ""))
          : Boolean(data.riskLevel);

      if (!isValidRiskLevel) missing.push("riskLevel");
    }

    // SAF + fondos mutuos/inversión: el perfil inversionista es obligatorio.
    if (
      company === CompanyType.SAF &&
      (typeProduct === "2" || typeProduct === "3")
    ) {
      (
        [
          "knowledgeAboutStockMarket",
          "investorExperienceLevel",
          "liquidityImportance",
          "investmentPercentageOfNetWorth",
          "riskTolerance",
          "investmentHorizon",
        ] as (keyof GeneralDataJuridical)[]
      ).forEach((field) => {
        if (!data[field]) missing.push(field);
      });
    }

    return missing;
  };

  const onSubmit = async (data: GeneralDataJuridical) => {
    const missingFields = getMissingCompanyFields(data);
    if (missingFields.length > 0) {
      missingFields.forEach((field) =>
        form.setError(field, {
          type: "required",
          message: "Este campo es obligatorio",
        }),
      );
      onInvalid();
      return;
    }

    const formatData = formatJuridicalFullAdapter({
      ...data,
      company,
      userCode,
      userName,
      customerType,
      typeProduct,
      typeClientST,
      clientCode: clientCode !== "" ? clientCode : null,
      corilLinkage,
    });

    const isSuccess = await executeJuridicalRegistration(formatData);

    if (!isSuccess) return;

    setInitialValues(data);
    setIsCompleted(true);
    nextStep();
  };

  return {
    form,
    handleSubmit: form.handleSubmit(onSubmit, onInvalid),
    isValid: form.formState.isValid,
    accountsData,
    countriesData,
    departmentsData,
    provincesData,
    districtData,
    isDisabledFields,
    isPendingDataSunatByRuc,
    taxSituations,
    taxpayersStates,
    contributingStates,
    companyPurposes,
    rixProfileData: listRixProfile,
    company,
    typeProduct,
    dataInvestoProfile,
    isFetchingInvestorProfile,
    documentTypesJuridical
  };
};
