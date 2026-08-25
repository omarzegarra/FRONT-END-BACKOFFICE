"use client";

import { Box } from "@mui/material";
import { ArrowRightIcon } from "../../../global/icons";
import { useNavigationButtons } from "./useNavigationButtons";
import { useRouter } from "next/navigation";
import { useNavigationStore } from "../../store/useNavigationStore";
import { SanitizedSvg } from "@ui/Atoms/SanitizedHtml/SanitizedHtml";

export const NavigationButtons = () => {
  const router = useRouter();
  const { boxes, svgContents, onSetModule } = useNavigationButtons();
  const setModule = useNavigationStore((state) => state.setModule);

  const boxStyles = {
    display: "flex",
    backgroundColor: "blue.300",
    textColor: "white",
    paddingX: "10px",
    paddingY: "22px",
    flexDirection: "column",
    alignItems: "center",
    borderRadius: "10px",
    width: "100%",
    minWidth: "98px",
    maxWidth: "128px",
    height: "128px",
    cursor: "pointer",
    ":hover": {
      backgroundColor: "skyblue.500",
    },
    "@media (max-width: 768px)": {
      maxWidth: "100%",
      minWidth: "100%",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",

      height: "68px",
    },
  };

  return (
    <div className="flex mt-[23px] gap-[10px] flex-row flex-wrap">
      {boxes.map((m, index) => (
        <Box
          key={index + m.description}
          sx={{ ...boxStyles }}
          onClick={() => onSetModule(m)}
        >
          {svgContents[m.icon] ? (
            <SanitizedSvg svg={svgContents[m.icon]} className="w-9 h-9" />
          ) : (
            <div className="w-9 h-9" />
          )}
          <h4 className="sm:mt-4 ml-2 sm:ml-0 font-medium text-lg sm:text-sm text-wrap text-center text-white">
            {m.description}
          </h4>
          <div className="block sm:hidden">
            <ArrowRightIcon className="" />
          </div>
        </Box>
      ))}
    </div>
  );
};
