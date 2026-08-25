import { useMemo, useState } from "react";
import { Tooltip } from "@mui/material";
import { useDropzone } from "react-dropzone";
import { useModal } from "@global/hooks/useModal";
import { getAcceptedFileTypes } from "@global/utils/fileUtils";
import { DownloadIcon } from "@global/icons/DownloadIcon";
import SearchFileIcon from "@global/icons/SearchFileIcon";
import { DropZoneComponent } from "@ui/BoxDropzone/ui/DropzoneComponent";
import { IMutualFundSubscriptionDeposit } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { ModalShowDepositDoc } from "modules/mutual-funds/components/ModalShowDepositDoc";
import { getDepositPreviewUrl } from "../../../services/subscription.service";
import { useDownloadDeposit } from "../ModalInvestmentInfo/useDownloadDeposit";
import { DigitalSubscriptionMode } from "../../../interfaces/digital-subscription.interface";

const IMAGE_EXTENSIONS = ["png", "jpg", "jpeg", "gif", "webp"];

interface Props {
    /** Primer depósito del SERVICIO_2 (codDeposito / codRegistro / fileExt) */
    deposito: IMutualFundSubscriptionDeposit | null;
    mode: DigitalSubscriptionMode;
    /** codRegistro de los datos del SERVICIO_2 (parámetro del SERVICIO_3) */
    detalleCodRegistro: string;
    /** Modo DEVOLUCION: sube el archivo con SERVICIO_7; devuelve true si fue OK */
    onUploadVoucher?: (file: File) => Promise<boolean>;
    uploadedFileName?: string;
}

/**
 * Card "Vista previa del voucher" / "Subir nuevo voucher":
 * - Descargar: SERVICIO_3 (downloadDeposito) vía useDownloadDeposit (reutilizado).
 * - Ampliar: imagen -> FilePreview2 (ModalShowDepositDoc reutilizado);
 *   PDF/Word -> abre en una página aparte.
 * - Modo DEVOLUCION (flujo 3): drop area estándar del design system
 *   (DropZoneComponent + getAcceptedFileTypes "public-funds-visual":
 *   PDF, Word e imágenes). El icono de descarga del header y la zona
 *   abren el selector y suben de inmediato con SERVICIO_7; no se muestra
 *   el voucher antiguo. El icono de ampliar queda deshabilitado hasta
 *   subir el archivo y luego previsualiza el voucher recién cargado.
 */
export const DigitalVoucherPreview = ({
    deposito,
    mode,
    detalleCodRegistro,
    onUploadVoucher,
    uploadedFileName,
}: Props) => {
    const { downloadDepositAction } = useDownloadDeposit();
    const modalShowDepositDoc = useModal();
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);

    const isReturnMode = mode === "DEVOLUCION";

    /**
     * Regla unificada (todos los flujos del popup digital): el SERVICIO_3
     * (preview inline, "Ampliar" y "Descargar") se llama SIEMPRE con
     * codDeposito = "0" y codRegistro = codRegistro de los datos del
     * SERVICIO_2; el fileExt sigue viniendo de la sección "depositos".
     */
    const effectiveDeposit = useMemo<IMutualFundSubscriptionDeposit | null>(() => {
        if (!deposito) return null;
        return {
            ...deposito,
            codigoDeposito: "0",
            codRegistro: detalleCodRegistro || deposito.codRegistro,
        };
    }, [deposito, detalleCodRegistro]);

    const fileExt = (effectiveDeposit?.fileExt || "").toLowerCase();
    const isImage = IMAGE_EXTENSIONS.includes(fileExt);

    /** Dropzone estándar (mismo stack que BoxDropzone/SimpleDropzone) */
    const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
        maxFiles: 1,
        multiple: false,
        noKeyboard: true,
        accept: getAcceptedFileTypes("public-funds-visual"),
        onDrop: async (accepted) => {
            const file = accepted[0];
            if (!file || !onUploadVoucher) return;
            const ok = await onUploadVoucher(file);
            if (ok) setUploadedFile(file);
        },
    });

    const previewUrl = useMemo(() => {
        if (!effectiveDeposit) return "";
        return getDepositPreviewUrl({
            codDeposito: effectiveDeposit.codigoDeposito,
            codRegistro: effectiveDeposit.codRegistro,
            fileExt: effectiveDeposit.fileExt,
        });
    }, [effectiveDeposit]);

    const handleZoom = () => {
        if (isReturnMode) {
            // Previsualiza el voucher recién subido en una página aparte
            if (!uploadedFile) return;
            const objectUrl = URL.createObjectURL(uploadedFile);
            window.open(objectUrl, "_blank", "noopener,noreferrer");
            return;
        }
        if (!effectiveDeposit) return;
        if (isImage) {
            modalShowDepositDoc.openModal();
            return;
        }
        // PDF / Word: abre en una página aparte
        window.open(previewUrl, "_blank", "noopener,noreferrer");
    };

    const handleDownload = () => {
        if (!effectiveDeposit) return;
        downloadDepositAction({
            codDeposito: effectiveDeposit.codigoDeposito,
            codRegistro: effectiveDeposit.codRegistro,
            fileExt: effectiveDeposit.fileExt,
        });
    };

    const isZoomDisabled = isReturnMode ? !uploadedFile : !effectiveDeposit;
    const isDownloadDisabled = !isReturnMode && !effectiveDeposit;

    return (
        <>
            {modalShowDepositDoc.open && effectiveDeposit && (
                <ModalShowDepositDoc
                    deposit={effectiveDeposit}
                    modalShowDepositDoc={modalShowDepositDoc}
                />
            )}
            <section className="rounded-2xl border border-zinc-400 border-opacity-50 w-full py-4 px-4 space-y-4 h-full flex flex-col">
                <div className="flex items-start justify-between gap-x-4">
                    <h3 className="font-bold text-xl">
                        {isReturnMode ? "Subir nuevo voucher:" : "Vista previa del voucher:"}
                    </h3>
                    <div className="flex items-center gap-x-3">
                        <button
                            type="button"
                            onClick={handleZoom}
                            disabled={isZoomDisabled}
                            className={isZoomDisabled ? "cursor-not-allowed" : undefined}
                        >
                            <Tooltip title="Ampliar" placement="top" arrow>
                                <span>
                                    <SearchFileIcon size={24} color={isZoomDisabled ? "#C8C8C8" : "currentColor"} />
                                </span>
                            </Tooltip>
                        </button>
                        <button
                            type="button"
                            onClick={isReturnMode ? open : handleDownload}
                            disabled={isDownloadDisabled}
                            className={isDownloadDisabled ? "cursor-not-allowed" : undefined}
                        >
                            <Tooltip title={isReturnMode ? "Subir voucher" : "Descargar"} placement="top" arrow>
                                <span>
                                    <DownloadIcon fill={isDownloadDisabled ? "#C8C8C8" : "#1164e7"} size={26} />
                                </span>
                            </Tooltip>
                        </button>
                    </div>
                </div>

                {isReturnMode ? (
                    <div className="flex-1 flex flex-col justify-center gap-y-4">
                        <DropZoneComponent
                            getRootProps={getRootProps}
                            getInputProps={getInputProps}
                            isDragActive={isDragActive}
                            typeFile="public-funds-visual"
                            maxFiles={1}
                        />
                        {uploadedFileName && (
                            <p className="text-sm text-[#12AC59] font-medium text-center">
                                Archivo cargado: {uploadedFileName}
                            </p>
                        )}
                    </div>
                ) : (
                    <div className="flex-1 min-h-[220px] rounded-2xl bg-[#FAFAFA] border border-[#E7E7E7] flex items-center justify-center overflow-hidden">
                        {effectiveDeposit ? (
                            isImage ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={previewUrl}
                                    alt="Voucher del depósito"
                                    className="max-h-[320px] w-auto object-contain"
                                />
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleZoom}
                                    className="text-[#1164E7] underline text-sm"
                                >
                                    Ver documento ({fileExt.toUpperCase()})
                                </button>
                            )
                        ) : (
                            <span className="text-sm text-gray-500">Sin voucher disponible</span>
                        )}
                    </div>
                )}
            </section>
        </>
    );
};
