import { createTheme } from "@mui/material";
import { Button, Input, TableCell, Text } from "./components";
import { gotham } from "@global/fonts/fonts";

declare module "@mui/material/styles" {
  interface Palette {
    skyblue: Palette["primary"];
    blue: Palette["primary"];
    green: Palette["primary"];
    gray: Palette["primary"];
  }

  interface PaletteOptions {
    skyblue?: PaletteOptions["primary"];
    blue?: PaletteOptions["primary"];
    green?: PaletteOptions["primary"];
    gray?: PaletteOptions["primary"];
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    topMenu: true;
    linkAsideActive: true;
    linkAside: true;
    login: true;
    buttonForm: true;
    whiteBlue: true;
  }
}

declare module "@mui/material/Input" {
  interface InputProps {
    customVariant?: "primary";
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    primaryLabel: true;
    secondaryLabel: true;
  }
}

declare module "@mui/material/Select" {
  interface SelectPropsVariantOverrides {
    primary: true;
  }
}

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1024,
      xl: 1536,
    }
  },
  typography: {
    fontFamily: gotham.style.fontFamily
  },
  palette: {
    skyblue: {
      "50":  "#E6EFF9",
      "100": "#B1D4FC",
      "200": "#F3F3FA",
      "300": "#2C6CB4",
      "400": "#E7F0FD",
      "500": "#3b71c7",
      "600": "#EBF7FF",
      "700": "#B2D0FF",
    },
    blue: {
      "50":  "#EAEDFD",
      "100": "#223F6B",
      "200": "#1164E7",
      "300": "#0A3D8D",
      "400": "#14205B",
      "500": "#19226D",
      "600": "#0C1438",
    },
    green: {
      "100": "#12AC59",
    },
    gray: {
      "50": "#777EA0",
      "100": "#E7E7E7",
      "200": "#82858B",
      "300": "#E7E9EB"
    },
  },
  components: {
    MuiButton: {
      variants: Button,
    },
    MuiInput: {
      variants: Input,
    },
    MuiTypography: {
      variants: Text
    },
    MuiTableCell: {
      variants: TableCell,
    }
  }
});

export default theme;