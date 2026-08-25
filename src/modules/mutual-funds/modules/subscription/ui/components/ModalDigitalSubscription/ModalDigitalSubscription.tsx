import { Skeleton } from "@mui/material";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { useModalDigitalSubscription } from "./useModalDigitalSubscription";
import { DigitalSubscriptionDetail } from "./DigitalSubscriptionDetail";
import { DigitalReviewSection } from "./DigitalReviewSection";
import { DigitalUpdateAmountSection } from "./DigitalUpdateAmountSection";
import { DigitalReturnSection } from "./DigitalReturnSection";
import { DigitalVoucherPreview } from "./DigitalVoucherPreview";

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

/**
 * Popup "Validación de la inversión" (canal DIGITAL - Suscripciones | Tesorería).
 * Se abre desde el icono OJO cuando canal = DIGITAL y el estado de la fila
 * tiene un modo mapeado (DIGITAL_MODE_BY_STATUS):
 * - VALIDACION (POR CONFIRMAR):  Detalle + En revisión + voucher (+ Actualizar monto).
 * - CONSULTA   (CONFIRMADO/ANULADO/DEVUELTO/EN TRANSITO/LIQUIDADA): solo lectura + voucher.
 * - DEVOLUCION (POR DEVOLVER):   Detalle + Devolución + subir nuevo voucher.
 * - REGISTRO   (REGISTRADO/ATENDIDO): sección única "Registro de la inversión".
 */
export const ModalDigitalSubscription = ({ isOpen, onClose }: Props) => {
    const {
        mode,
        rowStatus,
        detalle,
        deposito,
        codigoDisplay,
        isFetchingInfo,
        control,
        abono,
        estadoMonto,
        handleToggleEstadoMonto,
        isReviewConfirmEnabled,
        showReviewConfirmButton,
        requestReviewConfirm,
        showUpdateAmountSection,
        isMontoValidado,
        isMontoValido,
        isValidarEnabled,
        validarMonto,
        requestUpdateAmountAction,
        isVoucherUploaded,
        uploadedFileName,
        handleUploadVoucher,
        requestDevolver,
        pendingAction,
        cancelPendingAction,
        handleConfirmPendingAction,
    } = useModalDigitalSubscription(onClose);

    /**
     * Card del voucher:
     * - REGISTRO: nunca se muestra (sección única).
     * - DEVOLUCION: siempre se muestra (es la zona de subida; sin ella no
     *   se podría habilitar "Devolver").
     * - VALIDACION / CONSULTA (secciones de pre visualización): solo se
     *   muestra si el SERVICIO_2 trae depósitos; con "depositos" vacío se
     *   oculta la sección y el detalle ocupa todo el ancho.
     */
    const showVoucherCard = mode === "DEVOLUCION"
        || ((mode === "VALIDACION" || mode === "CONSULTA") && !!deposito);

    return (
        <>
            {pendingAction && (
                <CustomModalConfirmation
                    open={!!pendingAction}
                    onClose={cancelPendingAction}
                    onConfirm={handleConfirmPendingAction}
                    title={pendingAction.tipo === "devolver"
                        ? "¿Estás seguro de devolver?"
                        : "¿Estás seguro de confirmar?"}
                    content="Se actualizará el estado de la suscripción."
                    question="¿Deseas continuar?"
                    labelPrimary="Si"
                    labelSecundary="No"
                />
            )}

            <CustomModal
                open={isOpen}
                onClose={onClose}
                width="950px"
            >
                {isFetchingInfo ? (
                    <Skeleton
                        variant="rectangular"
                        height={420}
                        width={"100%"}
                    />
                ) : (
                    <div className="flex flex-col gap-y-5 text-blue-400 mt-8 px-4 pb-4">
                        <h1 className="font-bold text-2xl">
                            {`Validación de la inversión${codigoDisplay ? `: ${codigoDisplay}` : ""}`}
                        </h1>

                        <div className={`grid gap-5 ${showVoucherCard ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}>
                            <div className="flex flex-col gap-y-5">
                                <DigitalSubscriptionDetail
                                    detalle={detalle}
                                    mode={mode}
                                    rowStatus={rowStatus}
                                />

                                {mode === "VALIDACION" && (
                                    <DigitalReviewSection
                                        control={control}
                                        abono={abono}
                                        estadoMonto={estadoMonto}
                                        onToggleEstadoMonto={handleToggleEstadoMonto}
                                        onConfirm={requestReviewConfirm}
                                        isConfirmEnabled={isReviewConfirmEnabled}
                                        showConfirmButton={showReviewConfirmButton}
                                    />
                                )}

                                {mode === "DEVOLUCION" && (
                                    <DigitalReturnSection
                                        detalle={detalle}
                                        isDevolverEnabled={isVoucherUploaded}
                                        onDevolver={requestDevolver}
                                    />
                                )}
                            </div>

                            {showVoucherCard && (
                                <DigitalVoucherPreview
                                    deposito={deposito}
                                    mode={mode}
                                    detalleCodRegistro={detalle.codRegistro || ""}
                                    onUploadVoucher={handleUploadVoucher}
                                    uploadedFileName={uploadedFileName}
                                />
                            )}
                        </div>

                        {showUpdateAmountSection && (
                            <DigitalUpdateAmountSection
                                control={control}
                                isMontoValidado={isMontoValidado}
                                isMontoValido={isMontoValido}
                                isValidarEnabled={isValidarEnabled}
                                onValidar={validarMonto}
                                onAction={requestUpdateAmountAction}
                            />
                        )}
                    </div>
                )}
            </CustomModal>
        </>
    );
};
