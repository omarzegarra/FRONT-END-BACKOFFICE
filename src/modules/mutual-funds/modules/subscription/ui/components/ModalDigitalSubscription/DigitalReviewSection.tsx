import { Control } from "react-hook-form";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { RadioGroupForm } from "@ui/Atoms/RadioGroupForm";
import {
    DigitalEstadoMonto,
    DigitalValidationFormValues,
} from "../../../interfaces/digital-subscription.interface";

interface Props {
    control: Control<DigitalValidationFormValues>;
    abono: string;
    estadoMonto: DigitalEstadoMonto;
    onToggleEstadoMonto: (value: DigitalEstadoMonto) => void;
    onConfirm: () => void;
    isConfirmEnabled: boolean;
    showConfirmButton: boolean;
}

const ABONO_OPTIONS = [
    { value: "SI", label: "Si" },
    { value: "NO", label: "No" },
];

/**
 * Card "En revisión" (modo VALIDACION - estado POR CONFIRMAR):
 * - ¿Cliente abonó? (Si/No) con RadioGroupForm (RHF).
 * - Los checks "El monto coincide" / "Actualizar monto registrado" solo se
 *   muestran con abonó = Si y son excluyentes entre sí.
 */
export const DigitalReviewSection = ({
    control,
    abono,
    estadoMonto,
    onToggleEstadoMonto,
    onConfirm,
    isConfirmEnabled,
    showConfirmButton,
}: Props) => {
    return (
        <section className="rounded-2xl border border-zinc-400 border-opacity-50 w-full py-4 px-4 space-y-4">
            <h3 className="font-bold text-xl">En revisión:</h3>

            <RadioGroupForm
                control={control}
                name="abono"
                label="¿Cliente abonó?"
                options={ABONO_OPTIONS}
            />

            {abono === "SI" && (
                <div className="flex flex-col gap-y-3">
                    <label className="flex items-center gap-x-3 cursor-pointer">
                        <CustomCheckbox
                            checked={estadoMonto === "COINCIDE"}
                            onChange={() => onToggleEstadoMonto("COINCIDE")}
                        />
                        <span>El monto coincide.</span>
                    </label>
                    <label className="flex items-center gap-x-3 cursor-pointer">
                        <CustomCheckbox
                            checked={estadoMonto === "ACTUALIZAR"}
                            onChange={() => onToggleEstadoMonto("ACTUALIZAR")}
                        />
                        <span>Actualizar monto registrado.</span>
                    </label>
                </div>
            )}

            {showConfirmButton && (
                <CustomButton
                    type="button"
                    variant="primary"
                    className="w-full"
                    disabled={!isConfirmEnabled}
                    onClick={onConfirm}
                >
                    Confirmar
                </CustomButton>
            )}
        </section>
    );
};
