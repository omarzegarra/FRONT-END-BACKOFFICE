import { getTypeLinkageNaturalPerson } from "../utils/getTypeLinkageNaturalPerson";
import {
  IFirstStepsNaturalPerson,
  INaturalDataFormat,
} from "../interface/response/format-natural-data-response.interface";
import {
  IFirstStepNaturalPersonResponse,
  INaturalPersonResponse,
} from "../interface/response/natural-data-response.interface";
import {
  INITIAL_VALUES_LINKAGE,
  INITIAL_VALUES_PROXY_DATA_NATURAL,
} from "../registration-card/natural-person/const";
import { INITIAL_VALUES_ADITIONAL_DATA } from "../registration-card/natural-person/modules/holder-data/constants/initial-values";
import { getTypeLinkageSpouseNaturalPerson } from "../utils/getTypeLinkageSpouseNaturalPerson";

export const formatFirstStepsNaturalPerson = (
  data: IFirstStepNaturalPersonResponse
): IFirstStepsNaturalPerson => {
  const {
    datosBasicos,
    datosResidencia,
    datosExtras,
    datosVinculacion,
    datosTrabajo,
    mancomunado,
  } = data;

  const dataTypeLinkage = getTypeLinkageNaturalPerson(datosVinculacion);

  const dataTypeLinkageSpouse = getTypeLinkageSpouseNaturalPerson(datosExtras);

  return {
    generalStep: data.ordenActual,
    generalCompleted: data.completadoGeneral,
    stepPersonalData: {
      completed: datosBasicos.completado,
      stepNumber: datosBasicos.orden,
      percentage: datosBasicos.porcentajeParticipacion,
      fullName: datosBasicos.nombresCompletos,
      corpCode: datosBasicos.codigoClienteFinal,
      personalData: {
        country: datosResidencia.pais,
        department: datosResidencia.departamento,
        province: datosResidencia.provincia,
        district: datosResidencia.distrito,
        direction: datosResidencia.direccion,
        birthDate: datosExtras.anioNac && datosExtras.mesNac && datosExtras.diaNac
                ? `${datosExtras.anioNac}-${datosExtras.mesNac}-${datosExtras.diaNac}`
                : "",
        docNumber: datosBasicos.nroDocumento,
        docType: datosBasicos.tipoDocumento,
        firstName: datosBasicos.nombres,
        maternalSurname: datosBasicos.apellidoMat,
        paternalSurname: datosBasicos.apellidoPat,
        rucNumber: datosBasicos.nroRuc,
      },
    },
    stepAditionalData: {
      completed: datosExtras?.completado ?? false,
      stepNumber: datosExtras?.orden ?? 2,
      additionalData: datosExtras
        ? {
            gender: datosExtras.genero ?? "",
            nationality: datosExtras.nac1 ?? "",
            secondNationality: datosExtras.nac2 ?? "",
            birthCountry: datosExtras.codPaisNac ?? "",
            birthDate:
              datosExtras.anioNac && datosExtras.mesNac && datosExtras.diaNac
                ? `${datosExtras.anioNac}-${datosExtras.mesNac}-${datosExtras.diaNac}`
                : "",
            maritalStatus: datosExtras.estadoCivil ?? "",
            docTypeSpouse: datosExtras.tipoDocConyuge ?? "",
            docNumberSpouse: datosExtras.nroDocConyuge ?? "",
            firstNameSpouse: datosExtras.nombresConyuge ?? "",
            paternalSurnameSpouse: datosExtras.apePatConyuge ?? "",
            maternalSurnameSpouse: datosExtras.apeMatConyuge ?? "",
            nationalitySpouse: datosExtras.paisConyuge ?? "",
            residenceCountrySpouse: datosExtras.codigoResidenciaConyuge ?? "",
            countryBornSpouse: datosExtras.codigoPaisNacimientoConyuge ?? "",
            tinIndicator: datosExtras.indicadorTin ?? "",
            tinNumber: datosExtras.numTin ?? "",
            tinDescription: datosExtras.descMotivoTin ?? "",
            genderSpouse: datosExtras.generoConyuge
              ? datosExtras.generoConyuge[0]
              : "",
            birthDateSpouse:
              datosExtras.anioNacConyuge &&
              datosExtras.mesNacConyuge &&
              datosExtras.diaNacConyuge
                ? `${datosExtras.anioNacConyuge}-${datosExtras.mesNacConyuge}-${datosExtras.diaNacConyuge}`
                : "",
            beneficiary: datosExtras.tipoBeneficiario === "0" ? "T" : "P",
            isPEP: !datosExtras.pepConyugue ? "0" : datosExtras.pepConyugue,
            typeLinkage: (() => {
              const parientes = datosExtras?.parentsConyugue ?? [];

              if (parientes.length === 0) return "";

              const hasPersonType1 = parientes.some(p => p.personType === "1");
              const hasPersonType2 = parientes.some(p => p.personType === "2");

              if (hasPersonType1 && hasPersonType2) return "3";
              if (hasPersonType1) return "1";
              return "2";
            })(),
            ...dataTypeLinkageSpouse,
            arrayBeneficiary:
              datosExtras.tipoBeneficiario === "0"
                ? datosExtras.beneficiarios.length > 0
                  ? datosExtras.beneficiarios.map((beneficiary) => ({
                      typeBeneficiary: beneficiary.docTipoBen,
                      docType: beneficiary.tipoDoc,
                      docNumber: beneficiary.nroDoc,
                      firstName: beneficiary.nombres,
                      paternalSurname: beneficiary.apePat,
                      maternalSurname: beneficiary.apeMat,
                    }))
                  : []
                : [],
          }
        : INITIAL_VALUES_ADITIONAL_DATA,
    },

    stepLinkageData: {
      completed: datosVinculacion?.completado ?? false,
      stepNumber: datosVinculacion?.orden ?? 4,
      linkageData: datosVinculacion
        ? {
            email: datosVinculacion?.email ?? "",
            phone: datosVinculacion?.telefono ?? "",
            hasPublicFunctions: !datosVinculacion.laborpublica
              ? "0"
              : datosVinculacion.laborpublica,
            isPEP: !datosVinculacion.pep ? "0" : datosVinculacion.pep,
            isInstitutionalInvestor: !datosVinculacion.institucional
              ? "0"
              : datosVinculacion.institucional,
            hasProxy:
              !datosVinculacion.hasApoderado || mancomunado
                ? "0"
                : datosVinculacion.hasApoderado,
            publicEntity: datosVinculacion?.entidadPublica ?? "",
            publicEntityPosition: datosVinculacion?.cargoPublica ?? "",
            typeLinkage: (() => {
              const parientes = datosVinculacion?.parientes ?? [];

              if (parientes.length === 0) return "";

              const hasPersonType1 = parientes.some(p => p.personType === "1");
              const hasPersonType2 = parientes.some(p => p.personType === "2");

              if (hasPersonType1 && hasPersonType2) return "3";
              if (hasPersonType1) return "1";
              return "2";
            })(),
            ...dataTypeLinkage,
          }
        : INITIAL_VALUES_LINKAGE,
      proxyData: datosVinculacion
        ? {
            documentType: datosVinculacion.apoderados?.[0]?.tipoDocumento ?? "",
            documentNumber: datosVinculacion.apoderados?.[0]?.numeroDocumento ?? "",
            paternalSurname: datosVinculacion.apoderados?.[0]?.appaterno ?? "",
            maternalSurname: datosVinculacion.apoderados?.[0]?.apmaterno ?? "",
            firstName: datosVinculacion.apoderados?.[0]?.nombres ?? "",
            nationality: datosVinculacion.apoderados?.[0]?.nacionalidad ?? "",
            birthCountry: datosVinculacion.apoderados?.[0]?.codPaisNac ?? "",
            birthDate: datosVinculacion.apoderados?.[0]?.anoNac
              ? `${datosVinculacion.apoderados?.[0].anoNac}-${datosVinculacion.apoderados?.[0].mesNac}-${datosVinculacion.apoderados?.[0].diaNac}`
              : "",
            maritalStatus: datosVinculacion.apoderados?.[0]?.estCivil ?? "",
            genre: !datosVinculacion.apoderados?.[0]?.sexo
              ? ""
              : datosVinculacion.apoderados?.[0].sexo,
            address: datosVinculacion.apoderados?.[0]?.direccion ?? "",
            department: datosVinculacion.apoderados?.[0]?.codDist
              ? datosVinculacion.apoderados?.[0].codDist.substring(0, 2)
              : "",
            province: datosVinculacion.apoderados?.[0]?.codDist
              ? datosVinculacion.apoderados?.[0].codDist.substring(0, 4)
              : "",
            district: datosVinculacion.apoderados?.[0]?.codDist ?? "",
            phone: datosVinculacion.apoderados?.[0]?.telefono ?? "",
            email: datosVinculacion.apoderados?.[0]?.correo ?? "",
            profession: datosVinculacion.apoderados?.[0]?.profesion ?? "",
            firmType: datosVinculacion.apoderados?.[0]?.tipoFirma ?? "",
            powerDate: datosVinculacion.apoderados?.[0]?.anoPoderInsc
              ? `${datosVinculacion.apoderados?.[0].anoPoderInsc}-${datosVinculacion.apoderados?.[0].mesPoderInsc}-${datosVinculacion.apoderados?.[0].diaPoderInsc}`
              : "",
            registrationNumber:
              datosVinculacion.apoderados?.[0]?.partidaRegistral ?? "",
            countryPower: datosVinculacion.apoderados?.[0]?.paisPoder ?? "",
          }
        : INITIAL_VALUES_PROXY_DATA_NATURAL,
    },
    stepEmploymentData: {
      completed: datosTrabajo.completado,
      stepNumber: datosTrabajo.orden,
      employmentData: {
        employmentStatus: datosTrabajo.codsituacion ?? "",
        profession:
          !datosTrabajo.profesion || datosTrabajo.profesion === "0"
            ? ""
            : datosTrabajo.profesion,
        occupation:
          !datosTrabajo.ocupacion || datosTrabajo.ocupacion === "0"
            ? ""
            : datosTrabajo.ocupacion,
        workCenterName: datosTrabajo.centrolabores ?? "",
        economyActivity: datosTrabajo.actividad ?? "",
        jobTitle: datosTrabajo.cargo ?? "",
        yearsOfService:
          !datosTrabajo.tiemposervicio || datosTrabajo.tiemposervicio === "0"
            ? ""
            : datosTrabajo.tiemposervicio,
        annualSalary: datosTrabajo.codingresos ?? "",
        addressJob: datosTrabajo.direccionlaboral ?? "",
      },
    },
  };
};

export const formatNaturalPerson = (
  data: INaturalPersonResponse
): INaturalDataFormat => {
  const {
    datosBasicos,
    datosResidencia,
    datosExtras,
    datosVinculacion,
    datosTrabajo,
    datosBancarios,
    datosOrigenFondo,
    datosPerfilInversionita,
    ordenActual,
    completadoGeneral,
    mancomunado,
    mancomunados,
    numMancomunado,
  } = data;

  const otherOptionFind = datosOrigenFondo?.fondos?.find(
    (fund) => fund.id === 9
  );

  const {
    generalStep,
    generalCompleted,
    stepPersonalData,
    stepAditionalData,
    stepLinkageData,
    stepEmploymentData,
  } = formatFirstStepsNaturalPerson({
    ordenActual,
    completadoGeneral,
    datosBasicos,
    datosResidencia,
    datosExtras,
    datosVinculacion,
    datosTrabajo,
    mancomunado,
  });

  const dataInvestorProfile = datosPerfilInversionita.perfilInversionista ?? [];

  return {
    generalStep,
    generalCompleted,
    stepPersonalData,
    stepAditionalData,
    stepEmploymentData,
    stepLinkageData,
    company: datosBasicos.codigoEmpresa,
    customerCode: datosBasicos?.codigoCliente?.toString() ?? "",
    isPooled: mancomunado,
    numberPooled: numMancomunado,
    pooledCustomers: mancomunados
      ? mancomunados.map((customer) => formatFirstStepsNaturalPerson(customer))
      : null,
    typeProductSchema: {
      typeProduct:
        datosBasicos.fondoInversiones === "1" &&
        datosBasicos.fondoMutuos === "1"
          ? "3"
          : datosBasicos.fondoInversiones === "1"
          ? "1"
          : datosBasicos.fondoMutuos === "1"
          ? "2"
          : "",
    },
    typeAccountData: {
      typeAccount: !mancomunado ? "1" : "2",
      typeOption: datosBasicos.codigoTipoCuentaCliente,
    },
    corilLinkage: {
      hasVinculationCoril: datosExtras?.indVinculacion === "1" ? true : false,
      policyTerms: datosBasicos.envioFicha === "1" ? true : false,
      vinculationCoril: datosExtras?.indTipoVinculacion
        ? datosExtras.indTipoVinculacion
        : "",
      addons: datosBasicos.aceptaPd,
      policyProtection: datosBasicos.acptPdpr,
      officer: datosBasicos.funcionario
        ? datosBasicos.funcionario.toString()
        : "",
    },
    stepBankData: {
      completed: datosBancarios.completado,
      stepNumber: datosBancarios.orden,
      bankData: datosBancarios?.bancos
        ? datosBancarios.bancos.map((bank) => ({
            cci: bank.parNroCCI,
            numberAccount: bank.parNroCuenta,
            money: `${bank.descMoneda}-${bank.parMoneda}`,
            financialEntity: `${bank.parCodBanco}-${bank.descBanco}`,
            typeAcount: `${bank.parTCuenta}-${bank.desCuenta}`,
          }))
        : [],
    },
    stepInvestorProfile: {
      completed: datosPerfilInversionita.completado,
      stepNumber: datosPerfilInversionita.orden,
      investorProfileData: {
        question1: dataInvestorProfile[0]?.codigorespuesta ?? "",
        question2: dataInvestorProfile[1]?.codigorespuesta ?? "",
        question3: dataInvestorProfile[2]?.codigorespuesta ?? "",
        question4: dataInvestorProfile[3]?.codigorespuesta ?? "",
        question5: dataInvestorProfile[4]?.codigorespuesta ?? "",
      },
    },
    stepSourceOfFunds: {
      completed: datosOrigenFondo.completado,
      stepNumber: datosOrigenFondo.orden,
      sourceOfFundsData: {
        registerOtherCompany: "0",
        typeSignature: datosBasicos.tipoFirmaFicha ? datosBasicos.tipoFirmaFicha : "V",
        hasRUT: datosBasicos?.tieneRut === "S" ? "1" : "0",
        otherOption: otherOptionFind?.obs ?? "",
        policyTerms: datosOrigenFondo.completado ?? false,
        typeOperation:
          datosOrigenFondo.operaciones?.length > 0
            ? datosOrigenFondo.operaciones
                .filter((operation) => operation.estado)
                .map((operation) => operation.id.toString())
            : [],
        typeProfile:
          datosOrigenFondo.perfilInversionista?.length > 0 &&
          datosOrigenFondo.perfilInversionista[0]?.codigorespuesta
            ? `${datosOrigenFondo.perfilInversionista[0].codigopregunta}-${datosOrigenFondo.perfilInversionista[0].codigorespuesta}`
            : "",
        originFunds:
          datosOrigenFondo.fondos?.length > 0
            ? datosOrigenFondo.fondos
                .filter((fund) => fund.estado)
                .map((fund) => fund.id.toString())
            : [],
      },
    },
  };
};
