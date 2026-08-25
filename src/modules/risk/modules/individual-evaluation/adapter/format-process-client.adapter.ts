import {
  ClientReportCoril,
  ClientReportRuc,
  ClientReportRucFiscalAddress,
  ClientReportRucRepresentative,
  ClientReportScore,
  ClientReportSentinel,
  ClientReportTopTen,
  IProcessClient,
  IProcessClientResponse,
  ReporteClienteCoril,
  ReporteClientePuntaje,
  ReporteClienteRuc,
  ReporteClienteRucDomicilioFiscal,
  ReporteClienteRucRepresentante,
  ReporteClienteSentinel,
  ReporteClienteTopTen,
} from "../interface/response/process-client.interface";

export const clientReportRucAdapter = (
  data: ReporteClienteRuc
): ClientReportRuc => ({
  success: data.success,
  status: data.estado,
  message: data.message,
  data: {
    address: data.data.direccion,
    fullAddress: data.data.direccionCompleta,
    ruc: data.data.ruc,
    businessName: data.data.razonSocial,
    status: data.data.estado,
    condition: data.data.condicion,
    department: data.data.departamento,
    province: data.data.provincia,
    district: data.data.distrito,
    sunatUbigeo: data.data.ubigeoSunat,
  },
});

export const clientReportRucRepresentativeAdapter = (
  data: ReporteClienteRucRepresentante
): ClientReportRucRepresentative => ({
  success: data.success,
  status: data.estado,
  message: data.message,
  data: {
    documentType: data.data.tipoDeDocumento,
    documentNumber: data.data.numeroDeDocumento,
    name: data.data.nombre,
    position: data.data.cargo,
    sinceDate: data.data.fechaDesde,
  },
});

export const clientReportRucFiscalAddressAdapter = (
  data: ReporteClienteRucDomicilioFiscal
): ClientReportRucFiscalAddress => ({
  status: data.estado,
  success: data.success,
  message: data.message,
  data: {
    code: data.data.codigo,
    establishmentType: data.data.tipoDeEstablecimiento,
    economicActivity: data.data.actividadEconomica,
    address: data.data.direccion,
    fullAddress: data.data.direccionCompleta,
    department: data.data.departamento,
    province: data.data.provincia,
    district: data.data.distrito,
    sunatUbigeo: data.data.ubigeoSunat,
  },
});

export const clientReportSentinelAdapter = (
  data: ReporteClienteSentinel
): ClientReportSentinel => {
  const { Resultado: resultData } = data.data;

  return {
    success: data.success,
    status: data.estado,
    message: data.message,
    data: {
      opinion: data.data.Dictamen,
      reasons: [],
      sabioScore: data.data.scoreSabio,
      riskLevel: data.data.NivelRiesgo,
      recommendation: data.data.recomendacion,
      paymentCapacity: data.data.CapacidadPago,
      result: {
        document: resultData.Documento,
        businessName: resultData.RazonSocial,
        processDate: resultData.FechaProceso,
        semaphores: resultData.Semaforos,
        note: resultData.Nota,
        bankCount: resultData.NroBancos,
        totalDebt: resultData.DeudaTotal,
        overdueBankDebt: resultData.VencidoBanco,
        rating: resultData.Calificativo,
        currentSemaphore: resultData.SemaActual,
        previousSemaphore: resultData.SemaPrevio,
        worstBestSemaphore: resultData.SemaPeorMejor,
        worstBestSemaphoreDescription: resultData.SemaPeorMejorDescripcion,
        document2: resultData.Documento2,
        domicileStatus: resultData.EstDomic,
        domicileStatusDescription: resultData.EstDomicDescripcion,
        domicileCondition: resultData.CondDomic,
        domicileConditionDescription: resultData.CondDomicDescripcion,
        taxDebt: resultData.DeudaTributaria,
        laborDebt: resultData.DeudaLaboral,
        unpaidDebt: resultData.DeudaImpaga,
        protestDebt: resultData.DeudaProtestos,
        avgNonFinancialTerm: resultData.PlazoPromedioNoFinanciero,
        sbsDebt: resultData.DeudaSbs,
        cardAccounts: resultData.TarCtas,
        negativeReport: resultData.RepNeg,
        activityType: resultData.TipoActv,
        activityStartDate: resultData.FechIniActv,
        fiscalAddress: resultData.DireccionFiscal,
        wsCode: resultData.CodigoWs,
        wsCodeDescription: resultData.CodigoWsDescripcion,
      },
    },
  };
};

export const clientReportCorilAdapter = (
  data: ReporteClienteCoril
): ClientReportCoril => {
  return {
    success: data.success,
    message: data.message,
    data: {
      corilPayments: data.data.pagosCoril,
      averageTerms: data.data.plazosPromedio,
    },
  };
};

export const clientReportTopTenAdapter = (
  data: ReporteClienteTopTen
): ClientReportTopTen => {
  return {
    success: data.success,
    message: data.message,
    data: {
      ruc: data.data.ruc,
      ranking: data.data.ranking,
      minInvoicing: data.data.facturadoMinimo,
      maxInvoicing: data.data.facturadoMaximo,
      businessName: data.data.razonSocial,
      ciiu: data.data.ciiu,
      ciiuRev4: data.data.ciiuRev4,
      ciiuDescription: data.data.descripcionCiiu,
      ciiuRevision4Description: data.data.descripcionCiiuRevision4,
      specialSector: data.data.sectorEsp,
      size: data.data.tamano,
    },
  };
};

export const clientReportScoreAdapter = (
  data: ReporteClientePuntaje
): ClientReportScore => {
  return {
    scoring: data.scoring,
    sbs: data.sbs,
    corilPayments: data.pagosCoril,
    averageTerms: data.plazosPromedio,
    totalAmount: data.montoTotal,
    quantitativeScore: data.puntajeCuantitativo,
    qualitativeScore: data.puntajeCualitativo,
    ciiuDescription: data.ciuuDescripcion,
    quantitativeYearsInMarket: data.cuantitativoAniosMercado,
    quantitativeYearsInMarketScore: data.cuantitativoAniosMercadoPuntaje,
    quantitativeSentinelScore: data.cuantitativoScoreSentinel,
    quantitativeSentinelScoreRating: data.cuantitativoScoreSentinelPuntaje,
    quantitativeSbsRating: data.cuantitativoCalificacionSbs,
    quantitativeSbsRatingScore: data.cuantitativoCalificacionSbsPuntaje,
    quantitativeTotalProtests: data.cuantitativoTotalProtestos,
    quantitativeTotalProtestsScore: data.cuantitativoTotalProtestosPuntaje,
    quantitativeArrangements: data.cuantitativoArreglos,
    quantitativeArrangementsScore: data.cuantitativoArreglosPuntaje,
    quantitativeCorilPayments: data.cuantitativoPagosCoril,
    quantitativeCorilPaymentsScore: data.cuantitativoPagosCorilPuntaje,
    qualitativeCompanySize: data.cualitativoTamanioEmpresa,
    qualitativeCompanySizeScore: data.cualitativoTamanioEmpresaPuntaje,
    qualitativeEconomicGroup: data.cualitativoGrupoEconomico,
    qualitativeEconomicGroupScore: data.cualitativoGrupoEconomicoPuntaje,
    qualitativeEconomicSector: data.cualitativoSectorEconomico,
    qualitativeEconomicSectorScore: data.cualitativoSectorEconomicoPuntaje,
    qualitativeSectorScoring: data.cualitativoSectorEconomicoScoring,
    qualitativeManagementOpinion: data.cualitativoOpinionGerencia,
    qualitativeManagementOpinionScore: data.cualitativoOpinionGerenciaPuntaje,
  };
};

export const formatProcessClientAdapter = (
  data: IProcessClientResponse
): IProcessClient => {
  return {
    clientReportDni: data.reporteClienteDni,
    clientReportRuc: clientReportRucAdapter(data.reporteClienteRuc),
    clientReportRucRepresentative: clientReportRucRepresentativeAdapter(
      data.reporteClienteRucRepresentante
    ),
    clientReportRucFiscalAddress: clientReportRucFiscalAddressAdapter(
      data.reporteClienteRucDomicilioFiscal
    ),
    clientReportSentinel: clientReportSentinelAdapter(
      data.reporteClienteSentinel
    ),
    clientReportCoril: clientReportCorilAdapter(data.reporteClienteCoril),
    clientReportTopTen: clientReportTopTenAdapter(data.reporteClienteTopTen),
    clientReportScore: clientReportScoreAdapter(data.reporteClientePuntaje),
    reportPdf: data.reportePdf,
  };
};
