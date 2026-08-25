"use client";

import Link from "next/link";

import {
  HomeIcon,
  LogoutIcon,
  RoundMenuIcon,
  StatisticsIcon,
} from "@global/icons";
import { Box, Button } from "@mui/material";
import { useAside } from "modules/navigation/hook/useAside";
import { SanitizedSvg } from "@ui/Atoms/SanitizedHtml/SanitizedHtml";

export const Aside = () => {
  const {
    getOptionsQuery,
    isAsideOpen,
    menuOptions,
    splitPathName,
    toggleSideMenu,
    logout,
    menuSelected,
  } = useAside();

  const renderMenuItems = () => {
    if (menuOptions.length === 0 && splitPathName.length <= 3) return null;
    return menuOptions.map(({ code, description, icon }, index) => (
      <Button
        aria-label={description}
        key={index + ""}
        variant={menuSelected?.code === code ? "linkAsideActive" : "linkAside"}
        title={description}
        sx={{
          ":hover": {
            backgroundColor: "#EAEDFD",
          },
          width: "100%",
          height: "68px",
        }}
        className="flex flex-col items-center flex-1 gap-y-1"
        onClick={() => getOptionsQuery({ code, description })}
      >
        {icon ? (
          <SanitizedSvg
            svg={icon}
            className="w-6 h-6 flex items-center justify-center"
          />
        ) : (
          <StatisticsIcon sx={{ fontSize: "20px", color: "#14205B" }} />
        )}
        <span className="text-blue-400 text-[10px] font-normal truncate w-16">
          {description}
        </span>
      </Button>
    ));
  };

  return (
    <Box sx={{ position: "relative", zIndex: "100" }}>
      {isAsideOpen && (
        <Box
          onClick={() => toggleSideMenu()}
          className="fixed top-0 left-0 w-screen h-screen z-[20] bg-black opacity-30 lg:hidden"
        ></Box>
      )}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
          width: "78px",
          backgroundColor: "white",
          position: { xs: "fixed", lg: "sticky" },
          left: { xs: "100%", lg: "0" },
          top: { xs: "61.58px", lg: "0px" },
          zIndex: "25",
          borderTopRightRadius: { xs: "0px", lg: "10px" },
          borderBottomRightRadius: { xs: "0px", lg: "10px" },
          borderTopLeftRadius: { xs: "10px", lg: "0px" },
          borderBottomLeftRadius: { xs: "10px", lg: "0px" },
          borderRight: "1px solid",
          borderColor: "#E8E8E8",
          paddingBottom: "120px",
          transform: {
            xs: isAsideOpen ? "translateX(-100%)" : "translateX(0)",
            lg: "translateX(0)",
          },
          transitionDuration: "0.3s",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box
            sx={{
              paddingX: "22px",
              paddingY: "11px",
              height: "fit-content",
              display: { xs: "block", lg: "none" },
            }}
          >
            <RoundMenuIcon
              sx={{
                fontSize: "35px",
              }}
            />
          </Box>
          <Link href={"/intranet/"}>
            <Button
              aria-label={"Inicio"}
              variant={"linkAside"}
              sx={{
                ":hover": {
                  backgroundColor: "#EAEDFD",
                },
              }}
              className="flex flex-col flex-1 gap-y-1"
            >
              <HomeIcon
                sx={{
                  fontSize: "24px",
                  color: "blue.200",
                }}
              />
              <span className="text-blue-400 text-[10px] font-normal">
                Home
              </span>
            </Button>
          </Link>
          {renderMenuItems()}
        </Box>
        <Button variant="linkAside" type="button" onClick={logout}>
          <LogoutIcon
            sx={{
              fontSize: "20px",
              color: "blue.400",
            }}
          />
        </Button>
      </Box>
    </Box>
  );
};
