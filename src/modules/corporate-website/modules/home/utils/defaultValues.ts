import type { HomeSchemaType } from "../../../schemas/home.schema";

export const getHomeDefaultValues = (): HomeSchemaType => ({
  home: {
    heroSection: {
      title: "",
      description: "",
      isVisible: true,
      showVideo: false,
      videoUrl: "",
      image: null,
    },
    aboutUsSection: {
      prefix: "",
      title: "",
      description: "",
      isVisible: true,
      buttonText: "",
      buttonUrl: "",
      image: null,
      stats: [
        { indicator: "", value: "" },
        { indicator: "", value: "" },
        { indicator: "", value: "" },
      ],
    },
    ourCompaniesSection: {
      title: "",
      description: "",
      isVisible: true,
      companies: [
        {
          id: "sab",
          isVisible: true,
          abbreviation: "SAB",
          name: "Sociedad Agente de Bolsa",
          description:
            "Somos un modelo de gestión financiera del más alto nivel con una amplia variedad de instrumentos financieros. Trabajamos con representantes autorizados por la SMV.",
          color: "#D71344",
          url: "https://www.grupocoril.com/sab/",
          image: null,
        },
        {
          id: "saf",
          isVisible: true,
          abbreviation: "SAF",
          name: "Sociedad Administradora de Fondos",
          description:
            "Administramos fondos mutuos y de inversión con un enfoque en la rentabilidad, seguridad y transparencia para nuestros inversionistas.",
          color: "#F6921E",
          url: "https://www.grupocoril.com/saf/",
          image: null,
        },
        {
          id: "st",
          isVisible: true,
          abbreviation: "ST",
          name: "Sociedad Titulizadora",
          description:
            "Expertos en procesos de titulización de activos, proporcionando soluciones financieras estructuradas de alta eficiencia.",
          color: "#6CBD45",
          url: "https://www.grupocoril.com/st/",
          image: null,
        },
        {
          id: "cf",
          isVisible: true,
          abbreviation: "CORFID",
          name: "Corporación Fiduciaria",
          description:
            "Líderes regionales en servicios fiduciarios, gestionando patrimonios autónomos con los más altos estándares éticos.",
          color: "#009DCC",
          url: "https://www.grupocoril.com/cf/",
          image: null,
        },
        {
          id: "ba",
          isVisible: true,
          abbreviation: "alfin",
          name: "Banco Alfin",
          description:
            "Banco comprometido con el progreso, ofreciendo soluciones financieras integras para personas y empresas.",
          color: "#FA4414",
          url: "https://www.bancoafin.com.pe/",
          image: null,
        },
      ],
    },
    cookiesSection: {
      cookiePolicy: "",
      cookiePolicyUrl: "",
      cookiePopupConfig: "",
      requiredCookies: "",
      optionalCookies: "",
    },
    contactSection: {
      isVisible: true,
      mainImage: null,
      buttonText: "",
      confirmationImage: null,
      confirmationTitle: "",
      confirmationDescription: "",
    },
    featuredNewsSection: {
      isVisible: true,
      title: "",
      buttonText: "",
      buttonUrl: "",
      news: [
        {
          id: "news-1",
          isVisible: true,
          abbreviation: "SAB",
          name: "Sociedad Agente de Bolsa",
          color: "#D71344",
          url: "https://www.grupocoril.com/sab/",
          image: null,
          description:
            "Somos un modelo de gestión financiera del más alto nivel con una amplia variedad de instrumentos financieros. Trabajamos con representantes autorizados por la SMV.",
        },
        {
          id: "news-2",
          isVisible: true,
          abbreviation: "SAB",
          name: "Sociedad Agente de Bolsa",
          color: "#D71344",
          url: "https://www.grupocoril.com/sab/",
          image: null,
          description:
            "Somos un modelo de gestión financiera del más alto nivel con una amplia variedad de instrumentos financieros. Trabajamos con representantes autorizados por la SMV.",
        },
      ],
    },
  },
});
