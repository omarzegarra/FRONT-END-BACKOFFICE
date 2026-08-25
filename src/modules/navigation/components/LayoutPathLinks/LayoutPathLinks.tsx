"use client";

import { Box } from "@mui/material";
import { HomeNavIcon } from "modules/global/icons/HomeNavIcon";
import { ArrowRightIcon } from "../../../global/icons/ArrowRightIcon";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useTypePersonStore } from "modules/customer-registration/registration-card/person-type/store/useTypePersonStore";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";
import { BASE_INTRANET } from "@global/constants/enums";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { TYPE_COMPANY } from "modules/customer-registration/registration-card/company-type/constants/companies";

export const LayoutPathLinks = () => {
  const moduleSelected = useNavigationStore((state) => state.moduleSelected);
  const optionsSelected = useNavigationStore((state) => state.optionsSelected);
  const actionCardStore = useActionCardStore((state) => state.actionCard);
  const pathName = usePathname();

  const optionSelected = optionsSelected.filter((option) => {
    return pathName.includes(option.path);
  })[0];
  const typePerson = useTypePersonStore(
    (state) => state.initialValues.typePerson,
  );

  const company = useCompanyStore((state) => state.company);

  const getTypeCard = (path: string) => {
    const pathLength = pathName.split("/").filter((item) => item !== "");
    if (
      optionSelected?.pathName === BASE_INTRANET.CARD_MANAGEMENT &&
      pathLength.length > 3 &&
      typePerson
    ) {
      const companyFind = TYPE_COMPANY.find((item) => item.type === company);
      const addCompanyText =
        actionCardStore === "update" ? `- ${companyFind?.name}` : "";
      const action = actionCardStore === "register" ? "Registro" : "Edición";
      const typePersonText = typePerson === "1" ? "Natural" : "Jurídica";
      return `${action} de Cliente ${typePersonText} ${addCompanyText}`;
    }

    return path ?? "";
  };

  if (pathName.startsWith("/intranet/gestion-emisiones")) {
    return null;
  }

  return (
    <Box
      sx={{
        backgroundColor: "white",
        display: "flex",
        alignItems: "center",
        paddingX: "10px",
        paddingY: "10px",
        borderTopLeftRadius: "10px",
        borderTopRightRadius: "10px",
        top: "0",
        left: "0",
        height: "40px",
        zIndex: "100",
        textAlign: "center",
        "@media (max-width: 768px)": {
          display: "none",
        },
      }}
    >
      <Link href="/intranet/">
        <HomeNavIcon style={{ marginRight: "10px" }} />
      </Link>
      <ArrowRightIcon fill="#0C1438" />
      {moduleSelected && (
        <Link
          href={moduleSelected.path || "/intranet"}
          className="hover:underline"
          style={{
            marginRight: "10px",
            marginLeft: "10px",
            color: "#0C1438",
            fontWeight: "500",
            textDecoration: "none",
            cursor: "pointer",
          }}
        >
          {moduleSelected.title}
        </Link>
      )}
      {optionSelected && (
        <>
          <ArrowRightIcon fill="#0C1438" />
          <Link
            href={optionSelected.path}
            className="hover:underline"
            style={{
              marginRight: "10px",
              marginLeft: "10px",
              color: "#0C1438",
              fontWeight: "500",
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            {getTypeCard(optionSelected.label)}
          </Link>
          {(pathName.includes("/register") || pathName.includes("/create")) && (
            <>
              <ArrowRightIcon fill="#0C1438" />
              <p
                style={{
                  marginRight: "10px",
                  marginLeft: "10px",
                  color: "#0C1438",
                  fontWeight: "500",
                }}
              >
                Registro de Emisión
              </p>
            </>
          )}
        </>
      )}
    </Box>
  );
};
