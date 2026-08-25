"use client";

import Image from "next/image";
import { CustomAlertMessage } from "@ui/Atoms/CustomAlertMessage/CustomAlertMessage";
import Link from "next/link";
import { useEndRegister } from "../hooks/useEndRegister";
import { ModalCardsEnd } from "./ModalCardsEnd";
import { DownloadIcon } from "@global/icons/DownloadIcon";
import { BackButton } from "@ui/Atoms/BackButton/BackButton";
import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";
import { Typography } from "@mui/material";

export const EndRegister = () => {
  const {
    sendDocumentKeynua,
    isFetchindExtraCompanies,
    sourceFunds,
    modalCardSaf,
    cardsSAB,
    cardsSAF,
    cardsST,
    signatureJuridical,
    typePerson,
    backStep,
  } = useEndRegister();

  const geContentMessage = () => {
    /*
    if (sourceFunds.typeSignature === "V") {
      return (
        <>
          <h3 className="text-[1.25rem] text-blue-400 font-bold text-center max-w-[450px]">
            La ficha del cliente ha sido {actionCard === "register" ? "creada" : "actualizada"} con éxito.
          </h3>
          <p className="text-black text-sm text-center mt-6 max-w-[430px]">
            Por favor, informa al cliente que debe revisar su correo
            electrónico, donde recibirá un enlace para firmar digitalmente la
            documentación correspondiente.
          </p>
        </>
      );
    }
*/
    return (
      <>
        <h3 className="text-[1.25rem] text-blue-400 font-bold text-center max-w-[450px]">
          Gracias por llenar la Ficha de Registro, la información se guardo
          correctamente.
        </h3>
        <p className="text-black text-sm text-center mt-6 max-w-[430px]">
          <strong className="text-red-100">NOTA IMPORTANTE:</strong> Es
          necesario que presione Finalizar para limpiar la información ingresada
          y evitar que terceras personas puedan acceder a ella.
        </p>
        {isFetchindExtraCompanies ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6 w-full">
            <div className="animate-pulse bg-gray-200 h-14" />
            <div className="animate-pulse bg-gray-200 h-14" />
            <div className="animate-pulse bg-gray-200 h-14" />
          </div>
        ) : (
          <div className="flex flex-col justify-center lg:flex-row divide-y-2 gap-y-4 divide-blue-400 lg:divide-y-0 lg:divide-x-2 mt-6">
            {cardsSAB.length > 0 && (
              <div className="flex flex-col items-center gap-2.5 lg:flex-1">
                <span className="text-center text-sm">
                  {cardsSAB[0].companyName}
                </span>
                <Link
                  href={cardsSAB[0].link}
                  target="_blank"
                  className="px-3 block py-2 rounded-lg text-white cursor-pointer transition-all duration-200"
                  style={{
                    backgroundColor: `#${cardsSAB[0].color}`,
                  }}
                >
                  Descargar Ficha
                </Link>
              </div>
            )}
            {cardsSAF.length > 0 && (
              <div className="flex flex-col items-center gap-2.5 lg:flex-1">
                <span className="text-center text-sm">
                  {cardsSAF[0].companyName}
                </span>
                <button
                  className="px-3 block py-2 rounded-lg text-white cursor-pointer transition-all duration-200"
                  type="button"
                  onClick={modalCardSaf.openModal}
                  style={{
                    backgroundColor: `#${cardsSAF[0].color}`,
                  }}
                >
                  Ver Fichas
                </button>
              </div>
            )}
            {cardsST.length > 0 && (
              <div className="flex flex-col items-center gap-2.5 lg:flex-1">
                <span className="text-center text-sm">
                  {cardsST[0].companyName}
                </span>
                <Link
                  href={cardsST[0].link}
                  target="_blank"
                  className="px-3 block py-2 rounded-lg text-white cursor-pointer transition-all duration-200"
                  style={{
                    backgroundColor: `#${cardsST[0].color}`,
                  }}
                >
                  Descargar Ficha
                </Link>
              </div>
            )}
          </div>
        )}
      </>
    );
  };

  const getContentMessageNatural = () => {
    return (
      <>
        {modalCardSaf.open && (
          <ModalCardsEnd
            onClose={modalCardSaf.closeModal}
            open={modalCardSaf.open}
            data={cardsSAF}
          />
        )}

        {geContentMessage()}
        <button
          type="button"
          className="w-full h-[56px] font-normal text-xl bg-blue-400 text-white rounded-md shrink-0 hover:bg-blue-600 max-w-[300px] mt-6 mb-8"
          onClick={sendDocumentKeynua}
        >
          Finalizar
        </button>
        {sourceFunds.typeSignature === "V" && (
          <CustomAlertMessage
            classNameContainer="w-fit mx-auto text-center"
            message="Al dar finalizar se enviará un correo al cliente para que pueda firmar digitalmente."
          />
        )}
      </>
    );
  };

  const getContentMessageJuridical = () => {
    const messageEndJuridical =
      signatureJuridical === "V"
        ? "Nota: Presiona “Finalizar” para enviar el documento digital al cliente y realizar las notificaciones correspondientes."
        : "Nota: Una vez impresas las fichas, proceder con la firma del cliente y presiona “Finalizar” para realizar las notificaciones correspondientes..";

    return (
      <>
        <div>
          <h3 className="text-[1.25rem] text-blue-400 font-bold text-center max-w-[450px]">
            Registro guardado con éxito
          </h3>
          <p className="text-black text-sm text-center mt-4 max-w-[430px]">
            La ficha de registro se guardó correctamente.
          </p>
        </div>

        {isFetchindExtraCompanies ? (
          <div className="flex flex-col items-center gap-4 mt-6 w-full">
            <div className="animate-pulse bg-gray-200 max-w-sm w-full h-20" />
          </div>
        ) : (
          <div className="flex flex-col justify-center divide-y-2 gap-4 divide-blue-400 mt-6">
            {cardsSAB.length > 0 && (
              <div className="flex flex-col sm:flex-row items-center gap-2.5 lg:flex-1">
                <img src="\imgs\companies\company-3.png" />
                <Link
                  href={cardsSAB[0].link}
                  target="_blank"
                  className="px-3 py-2 rounded-lg text-white cursor-pointer transition-all duration-200 inline-flex items-center gap-2"
                  style={{
                    backgroundColor: `#${cardsSAB[0].color}`,
                  }}
                >
                  Ficha SAB <DownloadIcon />
                </Link>
              </div>
            )}
            {cardsSAF.length > 0 && (
              <div className={`flex flex-col sm:flex-row items-center gap-2.5 lg:flex-1 ${cardsSAB.length > 0 ? "py-4" : ""}`}>
                <img src="\imgs\companies\company-1.png" />

                <Link
                  href={cardsSAF[0].link}
                  target="_blank"
                  className="px-3 block py-2 rounded-lg text-white cursor-pointer transition-all duration-200"
                  style={{
                    backgroundColor: `#${cardsSAF[0].color}`,
                  }}
                >
                  Ficha SAF <DownloadIcon />
                </Link>
              </div>
            )}
            {cardsST.length > 0 && (
              <div className={`flex flex-col sm:flex-row items-center gap-2.5 lg:flex-1 ${cardsSAF.length > 0 || cardsSAB.length > 0 ? "pt-4" : "" } `}>
                <img src="\imgs\companies\company-2.png" />
                <Link
                  href={cardsST[0].link}
                  target="_blank"
                  className="px-3 block py-2 rounded-lg text-white cursor-pointer transition-all duration-200"
                  style={{
                    backgroundColor: `#${cardsST[0].color}`,
                  }}
                >
                  Ficha ST <DownloadIcon />
                </Link>
              </div>
            )}
          </div>
        )}

        <button
          type="button"
          className="w-full h-[56px] font-normal text-xl bg-blue-400 text-white rounded-md shrink-0 hover:bg-blue-600 max-w-[300px] mt-6 mb-8"
          onClick={sendDocumentKeynua}
        >
          Finalizar
        </button>

        <CustomAlertMessage message={messageEndJuridical} />
      </>
    );
  };

  return (
    <>
      <div className="flex flex-col w-full items-center justify-center flex-1 bg-white py-16 rounded-lg relative">
        {typePerson === "2" && (
          <div className="absolute top-6 left-0 w-full max-w-3xl mx-auto px-4">
            <Typography
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                color: "blue.400",
                fontWeight: "500",
                fontSize: "16px",
                cursor: "pointer",
                top: "0px",
              }}
              onClick={backStep}
            >
              <ArrowBackIcon />
              Anterior
            </Typography>
          </div>
        )}

        <Image
          src="/imgs/success-card.png"
          width="161"
          height="162"
          alt="success-register"
          className="mt-4 mb-8"
        />

        {typePerson === "1"
          ? getContentMessageNatural()
          : getContentMessageJuridical()}
      </div>
    </>
  );
};
