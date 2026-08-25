import { list } from "postcss";
import { ICustomerInformationResponse, ListadoFiles } from "../interface/customer-infomation.interface";
import { ICustomerInformation } from "../interface/customer-requirement.interface";

export const formatCustomerRequirement = (
  data: ICustomerInformationResponse
): ICustomerInformation => {
  const mapHolder = (titular: any) => ({
    foreign: titular.extranjero,
    documentType: titular.tipoDocumento,
    documentTypeDescription: titular.descripcionTipoDoc,
    personalData: {
      document: titular.datosPersonales.documento,
      maritalStatus: titular.datosPersonales.estadoCivil,
      gender: titular.datosPersonales.genero,
      documentIssueDate: titular.datosPersonales.fechaEmisionDocumento,
      documentExpirationDate:
        titular.datosPersonales.noCaduca === 'S'
          ? 'NO CADUCA'
          : titular.datosPersonales.fechaVencimientoDocumento,
      birthDate: titular.datosPersonales.fechaNacimiento,
      fullName: titular.datosPersonales.nombresApellidos,
      analysisDate : titular.datosPersonales.fechaEvaluacion,
      nationality: titular.datosPersonales.nacionalidad,
      isPep : titular.datosPersonales.pep,
    },
    searchResult: {
      moneyLaunderingMatch: titular.buscadorResultado.coicidenciaLavadoActivo,
      moneyLaunderingPaths: titular.buscadorResultado.rutasEncontradasLA,
      complaintsMatch: titular.buscadorResultado.coicidenciaDenuncias,
      complaintsPaths: titular.buscadorResultado.rutasEncontradasD,
      corruptionMatch: titular.buscadorResultado.coicidenciaCorrupcion,
      corruptionPaths: titular.buscadorResultado.rutasEncontradasC,
      listLA: titular.buscadorResultado.listadoLA !== null ? titular.buscadorResultado.listadoLA.map((item: ListadoFiles) => ({
        route: item.ruta,
        code: item.codigo,
        uri: item.uri,
        group: item.grupo,
        date: item.fechaCaptura
      })) : [],
      listD: titular.buscadorResultado.listadoD !== null ? titular.buscadorResultado.listadoD.map((item: ListadoFiles) => ({
        route: item.ruta,
        code: item.codigo,
        uri: item.uri,
        group: item.grupo,
        date: item.fechaCaptura
      })): [],
      listC: titular.buscadorResultado.listadoD !== null ? titular.buscadorResultado.listadoC.map((item: ListadoFiles) => ({
        route: item.ruta,
        code: item.codigo,
        uri: item.uri,
        group: item.grupo,
        date: item.fechaCaptura
      })) : [],
    },
    inspectorResult: {
      alertedListExists: titular.inspectorResultado.existeListaAlertada,
      reasonAlerted: titular.datosPersonales.motivoConflictoPep,
      hasConflict: titular.datosPersonales.conflictoPep,
      alertedLists: titular.inspectorResultado.listaAlertadas
        .filter((item) => item.idGrupoLista !== "8")
        .map((item) => ({
          idGroup: item.idGrupoLista,
          groupName: item.nombreGrupoLista,
          listTypeName: item.nombreTipoLista,
          querySource: item.fuenteConsulta,
          personType: item.tipoPersona,
          alias: item.alias,
          crime: item.delito,
          zone: item.zona,
          link: item.link,
          otherInformation: item.otraInformacion,
        })),
      alertedOwnListExists: titular.inspectorResultado.listaAlertadas.some((item) => item.idGrupoLista === "8"),
      alertedOwnMotivo: titular.inspectorResultado.listaAlertadas
        .filter((item) => item.idGrupoLista === "8")
        .map((item) => item.zona)
        .filter(Boolean)
        .join(" | "),
      alertedOwnLists: titular.inspectorResultado.listaAlertadas
        .filter((item) => item.idGrupoLista === "8")
        .map((item) => ({
          idGroup: item.idGrupoLista,
          groupName: item.nombreGrupoLista,
          listTypeName: item.nombreTipoLista,
          querySource: item.fuenteConsulta,
          personType: item.tipoPersona,
          alias: item.alias,
          crime: item.delito,
          zone: item.zona,
          link: item.link,
          otherInformation: item.otraInformacion,
        })),
    },
    sentinelResult: {
      creditScore: titular.sentinelResultado.puntajeNivelCrediticio,
      rating: titular.sentinelResultado.calificacion,
    },
  });

  return {
    accountName: data.nombreCuenta ?? "-",
    holder: data.titular ? mapHolder(data.titular) : null,
    beneficiaries:
      data.beneficiarios && data.beneficiarios.length > 0
        ? data.beneficiarios.map(mapHolder)
        : null,
    proxies:
      data.apoderados && data.apoderados.length > 0
        ? data.apoderados.map(mapHolder)
        : null,
  };
};
