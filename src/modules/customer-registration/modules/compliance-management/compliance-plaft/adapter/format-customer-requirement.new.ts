import { list } from "postcss";
import { ICustomerInformationNewResponse, ListadoFiles,TitularPersona,ResultadoCliente  } from "../interface/customer-infomation.interface.new";
import { ICustomerInformationNew,Owner } from "../interface/customer-requirement.interface.new";

export const formatCustomerRequirementNew = (
  data: ICustomerInformationNewResponse
): ICustomerInformationNew => {
  const mapHolder = (titular: any) => ({
    foreign: titular.extranjero,
    documentType: titular.tipoDocumento,
    documentTypeDescription: titular.descripcionTipoDoc,
    regLaboral : titular.regLaboral,
    regLaboralStatus: titular.regLaboralStatus,
    regLaboralFlag : titular.regLaboralFlag,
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

  const mapOwner = (person: TitularPersona): Owner => ({
    spouse: person.conyugue ? mapOwner(person.conyugue) : null,
    beneficiaries: person.beneficiarios?.length ? person.beneficiarios.map(mapOwner) : null,
    apoderados: person.apoderados?.length ? person.apoderados.map(mapOwner) : null,
    jointAccount: person.mancomunados?.length ? person.mancomunados.map(mapOwner) : null,
    holder: person.resultadoCliente ? mapHolder(person.resultadoCliente) : null,
  });

  return {
    accountName: data.nombreCuenta ?? "-",
    ownerPerson: data.titularPersona ? mapOwner(data.titularPersona) : null,
  };

};
