import React from "react";
import { toast } from "react-toastify";

interface CustomToastProps {
  titulo: string;
  mensaje: string;
  colorTitulo?: string;
}

interface CustomToastOptions extends CustomToastProps {
  tipo?: "success" | "error" | "warning" | "info";
}

const CustomToast: React.FC<CustomToastProps> = ({ titulo, mensaje, colorTitulo = "#000" }) => {
  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          fontWeight: "bold",
          fontSize: "25px",
          marginBottom: "6px",
          color: colorTitulo
        }}
      >
        {titulo}
      </div>
      <div style={{ whiteSpace: "pre-line" }}>{mensaje}</div>
    </div>
  );
};


export const showCustomToast = ({
  titulo,
  mensaje,
  tipo = "info",
  colorTitulo,
}: CustomToastOptions) => {
  const content = <CustomToast titulo={titulo} mensaje={mensaje} colorTitulo={colorTitulo} />;

  switch (tipo) {
    case "success":
      toast.success(content, { position: "top-center", style: {width: '600px'} });
      break;
    case "error":
      toast.error(content, { position: "top-center" });
      break;
    case "warning":
      toast.warning(content, { position: "top-center" });
      break;
    default:
      toast.info(content, { position: "top-center" });
      break;
  }
};

export default CustomToast;