"use client";

import { Box } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { useEffect, useState } from "react";

export const TopSubMenu = () => {
  const pathname = usePathname();
  const pathNameSplit = pathname.split("/");
  const [options, setOptions] = useState([]);
  const optionsStore = useNavigationStore((state) => state.options);
  const setOptionsSelected = useNavigationStore(
    (state) => state.setOptionsSelected,
  );

  useEffect(() => {
    setOptions(optionsStore);
  }, [optionsStore]);

  if (pathNameSplit.length === 4 && options.length === 0) return null;

  const findBestMatch = () => {
    let bestMatch = "";
    for (const opt of options) {
      if (
        pathname === opt.path ||
        pathname.startsWith(opt.path + "/") ||
        pathname.startsWith(opt.path)
      ) {
        if (opt.path.length > bestMatch.length) {
          bestMatch = opt.path;
        }
      }
    }
    return bestMatch;
  };

  const bestMatchPath = findBestMatch();
  return (
    <Box
      sx={{
        backgroundColor: "white",
        display: "flex",
        alignItems: "center",
        paddingX: "40px",
        height: "auto",
        textAlign: "center",
        marginTop: "0px",
        marginX: "0px",
        marginBottom: { xs: "0", lg: "20px" },
        "@media (max-width: 768px)": {
          display: "none",
        },
        overflowY: "hidden",
        overflowX: "auto",
        "&::-webkit-scrollbar": {
          height: "8px",
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "#B1D4FC",
          borderRadius: "4px",
        },
        "&::-webkit-scrollbar-track": {
          backgroundColor: "transparent",
        },
      }}
    >
      {options.length > 0 &&
        options.map(({ path, description, pathName, label, code }) => {
          const isActive = path === bestMatchPath;
          return (
            <Link
              key={path}
              href={path}
              style={{
                margin: "0 10px",
                fontWeight: "normal",
                fontSize: "14px",
                paddingLeft: "16px",
                justifyContent: "center",
                paddingRight: "16px",
                minWidth: "177px",
                textAlign: "center",
                height: "50px",
                position: "relative",
                display: "flex",
                alignItems: "center",
                borderBottom: isActive
                  ? "2px solid #1164E7"
                  : "2px solid transparent",
                color: isActive ? "white" : "#223F6B",
                backgroundColor: isActive ? "#14205B" : "white",
              }}
              onMouseEnter={(e) => {
                const span = e.currentTarget.querySelector("span");
                if (span) {
                  span.style.width = "100%";
                  span.style.left = "0";
                }
              }}
              onMouseLeave={(e) => {
                const span = e.currentTarget.querySelector("span");
                if (span) {
                  span.style.width = "0%";
                  span.style.left = "50%";
                }
              }}
              onClick={() => {
                setOptionsSelected([
                  { path, description, pathName, label, code },
                ]);
              }}
            >
              {description}
              <span
                style={{
                  content: '""',
                  position: "absolute",
                  left: "50%",
                  bottom: "0",
                  width: "0%",
                  height: "2px",
                  backgroundColor: "#1164E7",
                  transition: "width 0.3s ease, left 0.3s ease",
                }}
              />
            </Link>
          );
        })}
    </Box>
  );
};
