export const customerJuridicalAnalysisMock = {
  nombreCuenta: "26 RED S.A.C.",
  titularPersona: {
    beneficiarios: [
      {
        resultadoCliente: {
          nombreCuenta: "26 RED S.A.C.",
          extranjero: false,
          tipoDocumento: "1",
          descripcionTipoDoc: "D.N.I.",
          datosPersonales: {
            documento: "76585950",
            estadoCivil: "SOLTERO",
            genero: "MASCULINO",
            fechaEmisionDocumento: "2024-03-26",
            fechaInscripcion: "2024-03-26",
            fechaIniActividades: "2024-03-26",
            actividadEconomica: "ACTIVIDAD ECONOMICA",
            ciiuActEconomica: "43423",
            estadoContribuyente: "ACTIVO",
            condicionContribuyente: "HABIDO",
            fechaVencimientoDocumento: "2032-03-26",
            departamento: "LIMA",
            provincia: "LIMA",
            distrito: "MIRAFLORES",
            direccion: "AV. EJEMPLO 123",
            fechaNacimiento: null,
            nombresApellidos: "LUIS DIEGO PACCOTAYPE HINOSTROZA",
            nacionalidad: "",
            fechaEvaluacion: "2026-05-07",
          },
          buscadorResultado: {
            coicidenciaLavadoActivo: false,
            rutasEncontradasLA: [""],
            coicidenciaDenuncias: false,
            rutasEncontradasD: [""],
            coicidenciaCorrupcion: false,
            rutasEncontradasC: [""],
          },
          inspectorResultado: {
            existeListaAlertada: false,
            listaAlertadas: [],
          },
          sentinelResultado: {
            puntajeNivelCrediticio: "Puntaje Medio",
            calificacion:
              "NOR 100.00% CPP 0.00% DEF 0.00% DUD 0.00% PER 0.00%",
          },
        },
      },
    ],
    relacionados: [
      {
        resultadoCliente: {
          nombreCuenta: "26 RED S.A.C.",
          extranjero: false,
          tipoDocumento: "1",
          descripcionTipoDoc: "D.N.I.",
          datosPersonales: {
            documento: "76542122",
            estadoCivil: "",
            genero: "",
            fechaEmisionDocumento: null,
            fechaVencimientoDocumento: null,
            fechaNacimiento: null,
            nombresApellidos: "JOVANA LOURDES QUISPE IGNACIO",
            nacionalidad: "",
            fechaEvaluacion: "2026-05-07",
          },
          buscadorResultado: {
            coicidenciaLavadoActivo: false,
            rutasEncontradasLA: [""],
            coicidenciaDenuncias: false,
            rutasEncontradasD: [""],
            coicidenciaCorrupcion: false,
            rutasEncontradasC: [""],
          },
          inspectorResultado: {
            existeListaAlertada: false,
            listaAlertadas: [],
          },
          sentinelResultado: {
            puntajeNivelCrediticio: "Puntaje Muy Bajo",
            calificacion:
              "NOR 100.00% CPP 0.00% DEF 0.00% DUD 0.00% PER 0.00%",
          },
        },
      },
    ],
    relacionadosJuridicos: [
      {
        resultadoCliente: {
          extranjero: false,
          pais: "PE",
          tipoDocumento: "6",
          descripcionTipoDoc: "RUC",
          datosPersonales: {
            documento: "20499151528",
            nombresApellidos: "26 RED S.A.C.",
            nacionalidad: "PERU",
          },
          buscadorResultado: {
            coicidenciaLavadoActivo: true,
            rutasEncontradasLA: [
              "https://www.elespectador.com/judicial/desarticulada-red-dedicada-al-lavado-de-activos-article-87486/",
            ],
            coicidenciaDenuncias: true,
            rutasEncontradasD: [
              "https://web.guardiacivil.es/es/tramites/denuncias/",
            ],
            coicidenciaCorrupcion: true,
            rutasEncontradasC: ["https://redanticorrupcion.com/"],
          },
          inspectorResultado: {
            existeListaAlertada: false,
            listaAlertadas: [],
          },
          sentinelResultado: {
            puntajeNivelCrediticio: "No aplica",
            calificacion:
              "NOR 0.00% CPP 0.00% DEF 0.00% DUD 0.00% PER 100.00%",
          },
        },
      },
      {
        resultadoCliente: {
          extranjero: true,
          pais: "CL",
          tipoDocumento: "0",
          descripcionTipoDoc: "Otro",
          datosPersonales: {
            documento: "76.123.456-7",
            nombresApellidos: "Empresa Ejemplo SpA",
            nacionalidad: "Chile",
          },
          buscadorResultado: {
            coicidenciaLavadoActivo: false,
            rutasEncontradasLA: [""],
            coicidenciaDenuncias: false,
            rutasEncontradasD: [""],
            coicidenciaCorrupcion: false,
            rutasEncontradasC: [""],
          },
          inspectorResultado: {
            existeListaAlertada: false,
            listaAlertadas: [],
          },
        },
      },
    ],
    apoderados: [
      {
        resultadoCliente: {
          nombreCuenta: "26 RED S.A.C.",
          extranjero: false,
          tipoDocumento: "1",
          descripcionTipoDoc: "D.N.I.",
          datosPersonales: {
            documento: "76584122",
            estadoCivil: "",
            genero: "",
            fechaEmisionDocumento: null,
            fechaVencimientoDocumento: null,
            fechaNacimiento: null,
            nombresApellidos: "YHARA KATHERINE CARBAJAL HUAPAYA",
            nacionalidad: "",
            fechaEvaluacion: "2026-05-07",
          },
          buscadorResultado: {
            coicidenciaLavadoActivo: false,
            rutasEncontradasLA: [""],
            coicidenciaDenuncias: false,
            rutasEncontradasD: [""],
            coicidenciaCorrupcion: false,
            rutasEncontradasC: [""],
          },
          inspectorResultado: {
            existeListaAlertada: false,
            listaAlertadas: [],
          },
          sentinelResultado: {
            puntajeNivelCrediticio: "Puntaje Medio",
            calificacion:
              "NOR 100.00% CPP 0.00% DEF 0.00% DUD 0.00% PER 0.00%",
          },
        },
      },
      {
        resultadoCliente: {
          nombreCuenta: "26 RED S.A.C.",
          extranjero: false,
          tipoDocumento: "1",
          descripcionTipoDoc: "D.N.I.",
          datosPersonales: {
            documento: "74466126",
            estadoCivil: "",
            genero: "",
            fechaEmisionDocumento: null,
            fechaVencimientoDocumento: null,
            fechaNacimiento: null,
            nombresApellidos: "JANETH PAOLA TOMAIRO HUANCARI",
            nacionalidad: "",
            fechaEvaluacion: "2026-05-07",
          },
          buscadorResultado: {
            coicidenciaLavadoActivo: false,
            rutasEncontradasLA: [""],
            coicidenciaDenuncias: false,
            rutasEncontradasD: [""],
            coicidenciaCorrupcion: false,
            rutasEncontradasC: [""],
          },
          inspectorResultado: {
            existeListaAlertada: false,
            listaAlertadas: [],
          },
          sentinelResultado: {
            puntajeNivelCrediticio: "No aplica",
            calificacion:
              "NOR 100.00% CPP 0.00% DEF 0.00% DUD 0.00% PER 0.00%",
          },
        },
      },
    ],
    mancomunados: [],
    resultadoCliente: {
      nombreCuenta: "26 RED S.A.C.",
      extranjero: true,
      tipoDocumento: "6",
      descripcionTipoDoc: "RUC",
      datosPersonales: {
        documento: "20499151528",
        estadoCivil: "ESTADO CIVIL",
        genero: "GENERO",
        fechaInscripcion: "2024-03-26",
        fechaIniActividades: "2024-03-26",
        fechaEmisionDocumento: null,
        fechaVencimientoDocumento: null,
        fechaNacimiento: "1996-09-20",
        nombresApellidos: "26 RED S.A.C.",
        nacionalidad: "PERU",
        actividadEconomica: "ACTIVIDAD ECONOMICA",
        ciiuActEconomica: "43423",
        actividadEconomicaSecundaria: "ACTIVIDAD ECONOMICA SECUNDARIA",
        ciiuActEconomicaSecundaria: "9609",
        actividadComercioExterior: "SIN ACTIVIDAD",
        sistemaEmisionComprobante: "SIN SISTEMA",
        sistemaContabilidad: "SIN SISTEMA",
        estadoContribuyente: "ACTIVO",
        condicionContribuyente: "HABIDO",
        departamento: "LIMA",
        provincia: "LIMA",
        distrito: "MIRAFLORES",
        direccion: "AV. EJEMPLO 123",
        fechaEvaluacion: "2026-05-07",
      },
      buscadorResultado: {
        coicidenciaLavadoActivo: true,
        rutasEncontradasLA: [
          "https://www.elespectador.com/judicial/desarticulada-red-dedicada-al-lavado-de-activos-article-87486/",
        ],
        coicidenciaDenuncias: true,
        rutasEncontradasD: [
          "https://web.guardiacivil.es/es/tramites/denuncias/",
        ],
        coicidenciaCorrupcion: true,
        rutasEncontradasC: ["https://redanticorrupcion.com/"],
      },
      inspectorResultado: {
        existeListaAlertada: false,
        listaAlertadas: [],
      },
      sentinelResultado: {
        puntajeNivelCrediticio: "No aplica",
        calificacion: "NOR 0.00% CPP 0.00% DEF 0.00% DUD 0.00% PER 100.00%",
      },
      regLaboral: "REGIMEN REFORZADO",
      regLaboralStatus: "POR APROBAR GERENCIA",
    },
  },
};
