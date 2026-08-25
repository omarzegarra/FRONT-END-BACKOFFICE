import { ComponentsVariants } from "@mui/material";

export const Button:ComponentsVariants["MuiButton"] = [
  {
    props: { variant: 'topMenu' },
    style: {
      height: 'fit-content',
      backgroundColor: '#B1D4FC',
      color: 'white',
      fontWeight: '500', 
      padding: '12px 28px',
      fontSize: '14px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '10px',
      gap: '11px',
      ":hover": {
        backgroundColor: 'none',
      }
    },
  },
  {
    props: { variant: 'linkAsideActive' },
    style: {
      paddingLeft: '0px',
      paddingRight: '0px',
      paddingTop: '15px',
      paddingBottom: '15px',
      backgroundColor: '#EAEDFD', // blue.50
      width: "100%",
      position: 'relative',
      '&::after': {
        content: '""',
        width: '4px',
        height: '100%',
        position: 'absolute',
        left: '0',
        top: '0',
        backgroundColor: '#1164E7', // blue.150
      },
    },
  },
  {
    props: { variant: 'linkAside' },
    style: {
      paddingLeft: '0px',
      paddingRight: '0px',
      paddingTop: '15px',
      paddingBottom: '15px',
      backgroundColor: 'white',
      width: "100%"
    },
  },
  {
    props: { variant: 'login' },
    style: {
      backgroundColor: '#2C6CB4',
      color: 'white',
      fontSize: '18px',
      fontWeight: '500', // medium
    },
  },
  {
    props: {variant: "buttonForm"},
    style: {
      backgroundColor: "#1164E7",
      color: "white",
      fontSize: "14px",
      fontWeight: "500",
      borderRadius: "10px",
      textTransform: "none",
    }
  },
  {
    props: {variant: "whiteBlue"},
    style: {
      backgroundColor: "#FFFFFF",
      color: "#1164E7",
      border: "2px solid #1164E7",
      fontSize: "14px",
      fontWeight: "500",
      borderRadius: "10px",
      lineHeight: "20px",
      textTransform: "none",
    }
  }
];
