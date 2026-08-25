export const CORPORATE_WEBSITE_CONTAINER_STYLES = {
  container: {
    marginTop: "-29px",
    marginBottom: 0,
    marginLeft: "-20px",
    marginRight: "-20px",
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 0,
    paddingRight: 0,
    width: "calc(100% + 40px)",
    position: "relative" as const,
    lineHeight: 0,
  },
  contentArea: {
    marginTop: 0,
    paddingLeft: "20px",
    paddingRight: "20px",
  },
};

export const LIST_SECTION_STYLES = {
  whiteCard: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow:
      "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    padding: "24px",
  },
  filterButtonPrimary: {
    height: "50px",
    minWidth: "200px",
    px: 4,
    backgroundColor: "#2563EB",
    borderRadius: "12px",
    textTransform: "none" as const,
    fontWeight: 600,
    boxShadow: "none",
    "&:hover": { backgroundColor: "#1d4ed8", boxShadow: "none" },
  },
  filterButtonOutlined: {
    height: "50px",
    minWidth: "200px",
    px: 4,
    borderColor: "#2563EB",
    color: "#2563EB",
    borderRadius: "12px",
    textTransform: "none" as const,
    fontWeight: 600,
    "&:hover": {
      borderColor: "#1d4ed8",
      backgroundColor: "rgba(37, 99, 235, 0.04)",
    },
  },
  textField: {
    "& .MuiOutlinedInput-root": {
      borderRadius: "12px",
      backgroundColor: "white",
      height: "50px",
      "& fieldset": { borderRadius: "12px" },
    },
  },
  select: {
    borderRadius: "12px",
    height: "50px",
    backgroundColor: "white",
    "& fieldset": { borderRadius: "12px" },
    "& .MuiSelect-select": { height: "50px", boxSizing: "border-box" },
  },
};
