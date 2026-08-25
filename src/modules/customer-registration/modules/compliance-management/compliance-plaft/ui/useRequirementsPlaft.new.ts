import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useDocumentType } from "@global/hooks/useDocumentType";
import { toast } from "react-toastify";
import { useDocumentReniec } from "@global/hooks/useDocumentReniec";
import { useDocumentCE } from "@global/hooks/useDocumentCE";
import { DocType } from "@global/constants/enums";
import { formatDateDDMMYYYY } from "@global/utils/formatDate";
import {
  getCustomerInformationNew,
  postSearchPrecedent,
  postSearchPrecedentV2,
  updateReportLaft,
} from "../service/customer-information.service";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { formatCustomerRequirement } from "../adapter/format-customer-requirement";
import { formatCustomerRequirementNew } from "../adapter/format-customer-requirement.new";

import { ICustomerInformation } from "../interface/customer-requirement.interface";
import { ICustomerInformationNew } from "../interface/customer-requirement.interface.new";

import {
  searchPrecedentSchema,
  SearchPrecedentSchema,
} from "../schema/search-precedent.schema";
import { useDownloadCardInformation } from "../hooks/useDownloadCardInformation";
import { ICardPlaftInformation } from "../interface/download-card-information.interface";
import { useObserveCustomer } from "../../hooks/useObserveCustomer";
import { approveObservation } from "modules/customer-registration/modules/observations/service/observation.service";
import { useModal } from "@global/hooks/useModal";
import { getFilesApprovedCompliance } from "../../service/compliance.service";
import { IFileApproveCompliance } from "../../interface/filesApprove.interface";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useRequirementsPlaftNew = () => {
  const {
    customer,
    setShowRequeriments,
    openModalObservationFiles,
    openObservationPage,
    isOpenModalApproveCompliance,
    onOpenModalApproveCompliance,
    onCloseModalApproveCompliance,
    isOpenModalFileApproved,
    onOpenModalFileApproved,
    onCloseModalFileApproved
  } = useConsultCard();

  const userCode = useAuthStore((state) => state.code);

  const [customerData, setCustomerData] = useState<ICustomerInformation | null>(
    null
  );

    const [customerDataNew, setCustomerDataNew] = useState<ICustomerInformationNew | null>(
    null
  );

  const [infoFiles, setInfoFiles] = useState<IFileApproveCompliance[]>([])

  const [filtersPDF, setFiltersPDF] = useState<ICardPlaftInformation>({
    mode: "D",
    documentNumber: customer.documentNumber,
    documentType: customer.documentType.toString(),
    customerCode: customer.accountCode.toString(),
    companyCode: customer.company,
  });

  const setLoader = useLoaderStore((state) => state.setLoader);

  const formIndependentSearch = useForm<SearchPrecedentSchema>({
    defaultValues: {
      documentType: "",
      documentNumber: "",
      name: "",
      nameOtherDocument: "",
      birthDate: "",
    },
    resolver: yupResolver(searchPrecedentSchema),
    mode: "all",
  });

  const queryClient = useQueryClient();

  const watchDocumentType = formIndependentSearch.watch("documentType");

  const watchNumberDocument = formIndependentSearch.watch("documentNumber");

  const { dataDocuments, isPendingDocuments } = useDocumentType();

  const { onDocumentReniec, isFetchingDocumentReniec } = useDocumentReniec();

  const { onDocumentCE, isFetchingDocumentCE } = useDocumentCE();

  const { modalPDF, onDownloadCardInformation, pdfUrl } =
    useDownloadCardInformation();

  const { onObserveCustomer } = useObserveCustomer();

 const { data: dataNew, isFetching: isFetchingCustomerData } = useQuery({
  queryKey: ["customer-information", { customer }],
  queryFn: async () => {
    if (!customer) return null;
    const response = await getCustomerInformationNew(
      customer.company,
      customer.accountCode.toString()
    );
    console.log(response);
    const data = formatCustomerRequirementNew(response.data);
    console.log(data);
    setCustomerDataNew(data);
    return data;
  },
});
  

  const { data: files, isFetching: isFetchingFileApproved } = useQuery({
    queryKey: ["customer-files-approved", { customer }],
    queryFn: async () => {
      if (!customer) return null;
      const response = await getFilesApprovedCompliance(
        {
          codCliente: customer.accountCode.toString(),
          codEmpresa:customer.company.toString(),
        }
      );
      setInfoFiles(response.data)
      // const data = formatCustomerRequirement(response.data);
      // setCustomerData(data);
      return response.data;
    },
  });

  const { mutateAsync: onApproveObservationObs } = useMutation({
    mutationKey: ["approve-observation"],
    mutationFn: async () => {
      setLoader(true);
      return await approveObservation(
        customer.accountCode.toString(),
        customer.company,
        userCode
      );
    },
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync: onUpdateReporteLaft } = useMutation({
    mutationKey: ["update-report-laft"],
    mutationFn: async (data: ICardPlaftInformation) => {
          setLoader(true);
          const response = await updateReportLaft({
            codigoCliente: data.customerCode,
            numeroDocumento: data.documentNumber,
            tipoDocumento: data.documentType,
            codigoEmpresa: data.companyCode,
            modo: data.mode,
          });
          return response;
    },
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const {
    mutateAsync: onSearchPrecedent,
    isPending: isPendingSearchPrecedent,
  } = useMutation({
    mutationKey: ["search-precedent-customer"],
    mutationFn: async (data: SearchPrecedentSchema) => {
      setLoader(true);
      return await postSearchPrecedentV2({
        numeroDocumento: data.documentNumber,
        tipoDocumento: data.documentType,
        nombresApellidos: data.name,
        descripcionTipoDoc: data.nameOtherDocument,
        fechaNacimiento: data.birthDate
          ? formatDateDDMMYYYY(data.birthDate)
          : "",
      });
    },
    onSuccess: (data) => {
      const response = formatCustomerRequirementNew(data.data);
      setCustomerDataNew(response);
      setFiltersPDF({
        mode: "I",
        companyCode: "",
        customerCode: "",
        documentNumber: response.ownerPerson.holder.personalData.document,
        documentType: response.ownerPerson.holder.documentType,
      });
    },
    onError: (error) => {
      toast.error(error.message);
      setCustomerData(null);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSubmit = async (data: SearchPrecedentSchema) => {
    await onSearchPrecedent(data);
  };

  const handleDownloadCardInformation = () => {
    if (!customer) return;
    onDownloadCardInformation(filtersPDF);
  };

  const handleUpdateLaftReport = async () => {
  if (!customer) return;

  await onUpdateReporteLaft(filtersPDF);

  // 🔄 Refresca la data del cliente
    queryClient.invalidateQueries({
      queryKey: ["customer-information"],
    });
  };

  const handleUpdateReporteLaft = () => {
    if (!customer) return;
    onDownloadCardInformation(filtersPDF);
  };

  const openObservations = async () => {
    await onObserveCustomer({
      company: customer.company,
      customerCode: customer.accountCode.toString(),
    }).then((res) => {
      setShowRequeriments(false);
      openObservationPage(customer);
    });
  };

  useEffect(() => {
    if (watchDocumentType !== "0") {
      formIndependentSearch.setValue("nameOtherDocument", "");
      formIndependentSearch.clearErrors("nameOtherDocument");
    }
    if (watchDocumentType !== DocType.CE) {
      formIndependentSearch.setValue("birthDate", "");
      formIndependentSearch.clearErrors("birthDate");
    }
  }, [watchDocumentType]);

  useEffect(() => {
    if (watchNumberDocument.length === 8 && watchDocumentType === DocType.DNI) {
      onDocumentReniec(watchNumberDocument)
        .then((data) => {
          formIndependentSearch.setValue("name", data.fullName, {
            shouldValidate: true,
          });
        })
        .catch(() => {
          formIndependentSearch.setValue("name", "", { shouldValidate: true });
        });
    }
  }, [watchNumberDocument]);

  useEffect(() => {
    const dateSearch = formIndependentSearch.watch("birthDate");
    const [year, month, day] = dateSearch.split("-");

    if (
      watchDocumentType === DocType.CE &&
      watchNumberDocument.length >= 8 &&
      watchNumberDocument.length <= 12 &&
      formIndependentSearch.watch("birthDate") !== "Invalid Date" &&
      formIndependentSearch.watch("birthDate") &&
      formIndependentSearch.watch("birthDate").length === 10 &&
      year[0] !== "0"
    ) {
      onDocumentCE({
        date: formatDateDDMMYYYY(formIndependentSearch.watch("birthDate")),
        id: watchNumberDocument,
      })
        .then((data) => {
          formIndependentSearch.setValue("name", data.name, {
            shouldValidate: true,
          });
        })
        .catch(() => {
          formIndependentSearch.setValue("name", "", { shouldValidate: true });
        });
    }
  }, [watchNumberDocument, formIndependentSearch.watch("birthDate")]);

  return {
    customer,
    setShowRequeriments,
    customerData,
    customerDataNew,
    isFetchingCustomerData, 
    onSubmit,
    isPendingSearchPrecedent,
    formIndependentSearch,
    dataDocuments,
    isPendingDocuments,
    isFetchingDocumentReniec,
    isFetchingDocumentCE,
    modalPDF,
    pdfUrl,
    handleDownloadCardInformation,
    openObservations,
    onApproveObservationObs,
    isOpenModalApproveCompliance,
    onOpenModalApproveCompliance,
    onCloseModalApproveCompliance,
    isOpenModalFileApproved,
    onOpenModalFileApproved,
    onCloseModalFileApproved,
    files,
    isFetchingFileApproved,
    handleUpdateLaftReport
    // handleConfirmApproveCompliance
  };
};
