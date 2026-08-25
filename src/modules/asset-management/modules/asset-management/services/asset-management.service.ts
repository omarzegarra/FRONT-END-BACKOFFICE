import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { AssetDocumentType, AssetImportBatchDTO, AssetImportDetailDTO, AssetRegistrationDetailsDTO, ChangeStatusAssetManagementRequest, CreateAppraisalBody, CreateSeguroBody, FileResponse, IClientItem, IPatrimonyRegisterResponse, IPatrimonyResponse, IPatrimonyResumeResponse, RegisterPatrimonyBody } from "../interface/asset-management.interface";

export const getPatrimoniesListAssetManagement = (params: Record<string, number>): Promise<BaseResponse<IPatrimonyResponse>> => {
	const { page, size, companyCode } = params;
	return httpClient(`asset-registration/list?companyCode=${companyCode}&page=${page}&size=${size}`, {
		method: "get",
	});
};

export const getPatrimoniesResumListAssetManagement = (params: Record<string, number>): Promise<BaseResponse<IPatrimonyResumeResponse>> => {
  const { page, size, search } = params;
  return httpClient(`asset-registration/document-report?search=${search}&page=${page}&size=${size}`, {
    method: "get"
  });
};

export const registerMassiveAssetManagement = (body: FormData): Promise<BaseResponse<number>> => {
	return httpClient("asset-registration/import-from-excel", {
		method: "post",
		body,
		config: {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		},
	});
};

export const getBatchResult = (batchId: number): Promise<BaseResponse<AssetImportBatchDTO>> => {
  return httpClient(`asset-registration/import-status/${batchId}`, { method: "get" });
};

export const getBatchDetails = (batchId: number): Promise<BaseResponse<AssetImportDetailDTO[]>> => {
  return httpClient(`asset-registration/import-details/${batchId}`, { method: "get" });
};

export const changeStatusAssetManagement = (body: ChangeStatusAssetManagementRequest): Promise<BaseResponse> => {
	return httpClient(`asset-registration/change-status`, {
		method: "post",
		body,
	});
};

export const registerPatrimonyAssetManagement = (
  body: RegisterPatrimonyBody & {
    registryRecordFile: File | null;
    appraisalFile?: File | null;
    accountingCertFile?: File | null;
    literalCopyFile?: File | null;
    polizaSeguroFile?: File | null;
  }
): Promise<BaseResponse<IPatrimonyRegisterResponse>> => {
  const formData = new FormData();

  const {
    registryRecordFile,
    appraisalFile,
    accountingCertFile,
    literalCopyFile,
    polizaSeguroFile,
    ...payload
  } = body;

  formData.append("payload", JSON.stringify(payload));

  if (registryRecordFile) formData.append("partidaRegistral", registryRecordFile);
  if (appraisalFile) formData.append("tasacion", appraisalFile);
  if (accountingCertFile) formData.append("certificadoContable", accountingCertFile);
  if (literalCopyFile) formData.append("copiaLiteral", literalCopyFile);
  if (polizaSeguroFile) formData.append("insurancePolicy", polizaSeguroFile);

  return httpClient("asset-registration/register", {
    method: "post",
    body: formData,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  });
};

export const updatePatrimonyDocuments = (
  id: number,
  companyCode: string,
  body: {
    partidaRegistral?: File | null;
    accountingCertFile?: File | null;
    literalCopyFile?: File | null;
    insurancePolicyFile?: File | null;
  }
): Promise<BaseResponse<IPatrimonyRegisterResponse>> => {
  const formData = new FormData();

  const { partidaRegistral, accountingCertFile, literalCopyFile, insurancePolicyFile } = body;

  if (partidaRegistral) {
    formData.append("partidaRegistral", partidaRegistral);
  }

  if (accountingCertFile) {
    formData.append("certificadoContable", accountingCertFile);
  }
  if (literalCopyFile) {
    formData.append("copiaLiteral", literalCopyFile);
  }
  if (insurancePolicyFile) {
    formData.append("insurancePolicy", insurancePolicyFile);
  }

  formData.append("companyCode", companyCode);

  return httpClient(`asset-registration/${id}/documents`, {
    method: "put",
    body: formData,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  });
};


export const registerAppraisalAssetManagement = (
  body: CreateAppraisalBody & {
    documents: File[];
  }
): Promise<BaseResponse> => {
  const formData = new FormData();

  const { documents, ...payload } = body;

  formData.append("payload", JSON.stringify(payload));

  documents.forEach((file) => {
    if (file) {
      formData.append("documentos", file);
    }
  });

  return httpClient("tasacion/create", {
    method: "post",
    body: formData,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  });
};

export const registerSeguroAssetManagement = (
  body: CreateSeguroBody & {
    documents: File[];
  }
): Promise<BaseResponse> => {
  const formData = new FormData();

  const { documents, ...payload } = body;

  formData.append("payload", JSON.stringify(payload));

  documents.forEach((file) => {
    if (file) {
      formData.append("documentos", file);
    }
  });

  return httpClient("insurance-policy/create", {
    method: "post",
    body: formData,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  });
};

export const getAssetDocumentBase64 = (
  assetId: number,
  docType: AssetDocumentType,
  companyCode: number
): Promise<BaseResponse<FileResponse>> => {
  return httpClient(`asset-registration/${assetId}/documents/${docType}/${companyCode}`, {
    method: "get",
  });
};

export const getClientsByPatrimonyManagement = (patrimonyId: number, companyCode: number): Promise<BaseResponse<IClientItem[]>> => {
	return httpClient(`asset-registration/${patrimonyId}/${companyCode}/clients`, {
		method: "get",
	});
};

export const getAssetRegistrationShowUpdate = (
  id: number,
  companyCode: number
): Promise<BaseResponse<AssetRegistrationDetailsDTO>> => {
  return httpClient(`asset-registration/show-update/${id}/${companyCode}`, {
    method: "get",
  });
};

export const updatePatrimonyAssetManagement = (
  id: number,
  body: RegisterPatrimonyBody & {
    registryRecordFile?: File | null;
    appraisalFile?: File | null;
    accountingCertFile?: File | null;
    literalCopyFile?: File | null;
    polizaSeguroFile?: File | null;
  }
): Promise<BaseResponse<IPatrimonyRegisterResponse>> => {
  const formData = new FormData();

  const {
    registryRecordFile,
    appraisalFile,
    accountingCertFile,
    literalCopyFile,
    polizaSeguroFile,
    ...payload
  } = body;

  formData.append("payload", JSON.stringify(payload));

  if (registryRecordFile) formData.append("partidaRegistral", registryRecordFile);
  if (appraisalFile) formData.append("tasacion", appraisalFile);
  if (accountingCertFile) formData.append("certificadoContable", accountingCertFile);
  if (literalCopyFile) formData.append("copiaLiteral", literalCopyFile);
  if (polizaSeguroFile) formData.append("insurancePolicy", polizaSeguroFile);

  return httpClient(`asset-registration/${id}`, {
    method: "put",
    body: formData,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  });
};

type ReportFormat = "excel" | "pdf";

export const downloadPatrimonyResumReport = async (format: ReportFormat): Promise<void> => {
  const mimeType =
    format === "excel"
      ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      : "application/pdf";

  const extension = format === "excel" ? "xlsx" : "pdf";

  const response = await httpClient(`asset-registration/document-report/${format}`, {
    method: "get",
    config: { responseType: "arraybuffer" }
  });

  const blob = new Blob([response as any], { type: mimeType });
  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);
  link.href = href;
  link.setAttribute("download", `reporte_patrimonios_resumen.${extension}`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(href);

}

export const downloadPatrimonyReport = async (companyCode: number, format: ReportFormat): Promise<void> => {
  const mimeType =
    format === "excel"
      ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      : "application/pdf";

  const extension = format === "excel" ? "xlsx" : "pdf";

  const response = await httpClient(`asset-registration/report-patrimony/${format}/${companyCode}`, {
    method: "get",
    config: { responseType: "arraybuffer" },
  });

  const blob = new Blob([response as any], { type: mimeType });
  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);
  link.href = href;
  link.setAttribute("download", `reporte_patrimonios_${companyCode}.${extension}`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(href);
};

export const downloadPatrimonyReportAll = async (format: ReportFormat): Promise<void> => {
  const mimeType =
    format === "excel"
      ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      : "application/pdf";

  const extension = format === "excel" ? "xlsx" : "pdf";

  const response = await httpClient(`asset-registration/report-patrimony/${format}/all`, {
    method: "get",
    config: { responseType: "arraybuffer" },
  });

  const blob = new Blob([response as any], { type: mimeType });
  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);
  link.href = href;
  link.setAttribute("download", `reporte_patrimonios_general.${extension}`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(href);
};

export const downloadPatrimonyReportPdf = async (companyCode: number): Promise<void> => {
  const response = await httpClient(`asset-registration/report-patrimony/pdf/${companyCode}`, {
    method: "get",
    config: {
      responseType: "arraybuffer",
    },
  });

  const blob = new Blob([response as any], { type: "application/pdf" });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);
  link.href = href;
  link.setAttribute("download", `reporte_patrimonios_${companyCode}.pdf`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(href);
};

