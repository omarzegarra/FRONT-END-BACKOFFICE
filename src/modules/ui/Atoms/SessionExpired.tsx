"use client";

import { useUnauthorizedStore } from "@global/store/unauthorized/useUnauthorizedStore";
import { Box } from "@mui/material";
import { LOGOUT_URL } from "modules/accounting/const/process-url";

interface SessionExpiredProps {
  message?: string; // mensaje opcional
}

export const SessionExpired: React.FC<SessionExpiredProps> = ({ message }) => {
  const isUnauthorized = useUnauthorizedStore((state) => state.isUnauthorized);
  const messageUnauthorized = useUnauthorizedStore((state) => state.message);

  const handleClick = () => {
    document.cookie = "token=; Max-Age=0; path=/;";
    document.cookie = "auth=; Max-Age=0; path=/;";
    document.cookie = "user-auth=; Max-Age=0; path=/;";
    window.location.href = LOGOUT_URL;
  };

  if (!isUnauthorized) return null;

  return (
    <Box
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100vh",
        zIndex: 999999,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.3)",
      }}
    >
      <div className="bg-white p-6 rounded shadow-md flex flex-col items-center justify-center max-w-[400px]">
        <h2 className="text-3xl text-blue-400 font-bold mb-4 text-center">
          {message || "¡Sesión de usuario!"}
        </h2>
        <p className="text-base text-blue-400 font-medium text-center mb-4">
          {messageUnauthorized}
        </p>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
          type="button"
          onClick={handleClick}
        >
          Aceptar
        </button>
      </div>
    </Box>
  );
};
