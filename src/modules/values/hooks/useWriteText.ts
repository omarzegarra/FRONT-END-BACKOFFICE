import { toast } from "react-toastify";

export const useWriteText = () => {
  const onWriteText = (value: string) => {
    navigator.clipboard
      .writeText(value)
      .then(() => {
        toast.success("Texto copiado al portapapeles", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
        });
      })
      .catch((err) => {
        toast.error("Error al copiar el texto", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
        });
      });
  };

  return {
    onWriteText
  };
};
