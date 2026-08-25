import { TimerIcon } from "@global/icons";
import { ErrorCloseIcon } from "@global/icons/ErrorCloseIcon";
import { Box, Typography } from "@mui/material";
import { hideEmail } from "modules/auth/utils/hide-email";
import { PinInput } from "./PinInput";
import { NumericKeyBoard } from "./NumericKeyBoard";

interface OTPFormProps {
  email: string;
  error: boolean;
  handleBackspace: () => void;
  handleNumberClick: (number: number) => void;
  resendPin: () => void;
  OTP_LENGTH: number;
  timer: number;
  otp: string;
  variant?: "dark" | "light";
}

export const OTPForm = ({
  email,
  error,
  handleBackspace,
  handleNumberClick,
  resendPin,
  OTP_LENGTH,
  timer,
  otp,
  variant = "dark",
}: OTPFormProps) => {
  return (
    <Box width="324px" marginTop="25px">
      <Typography
        variant="h2"
        sx={{
          fontSize: "16px",
          fontWeight: "medium",
          color: variant === "dark" ? "white" : "#14205B",
          marginBottom: "15px",
          textAlign: "center",
        }}
      >
        Ingrese el código de 4 dígitos enviado al correo {email}
      </Typography>
      <PinInput lenghtPinInput={OTP_LENGTH} value={otp} error={error} />
      <Box
        sx={{
          display: "flex",
          backgroundColor: error ? "#EF240F" : "#EAEDFF",
          alignItems: "center",
          justifyContent: "center",
          padding: { xs: "6px 25.5px", lg: "6px 25.5px" },
          columnGap: "10px",
          borderRadius: "10px",
          marginBottom: "25px",
        }}
      >
        {error && (
          <>
            <ErrorCloseIcon
              sx={{
                fontSize: { xs: "20px", lg: "24px" },
              }}
            />
            <Typography
              sx={{
                fontWeight: "400",
                fontSize: "14px",
                lineHeight: "16.8px",
              }}
            >
              Código incorrecto
            </Typography>
          </>
        )}
        {!error && (
          <>
            <TimerIcon width="24px" height="24px" />

            {timer > 0 ? (
              <Typography
                component="p"
                sx={{
                  fontSize: "14px",
                  fontWeight: "normal",
                  color: "#79797D",
                }}
              >
                Tu código finaliza en
                <Typography
                  component="span"
                  sx={{
                    color: "blue.300",
                    fontSize: "14px",
                  }}
                >
                  {" "}
                  {timer} segundos
                </Typography>
              </Typography>
            ) : (
              <Typography
                component="p"
                sx={{
                  fontSize: "14px",
                  fontWeight: "normal",
                  color: "#79797D",
                }}
              >
                Tu código finalizó
              </Typography>
            )}
          </>
        )}
      </Box>
      <NumericKeyBoard
        onBackspace={handleBackspace}
        onNumberClick={handleNumberClick}
        resendPin={resendPin}
        variant={variant}
      />
    </Box>
  );
};
