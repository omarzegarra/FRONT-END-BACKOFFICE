import { Alert, MenuItem, Select, Skeleton, TextField } from "@mui/material";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalRegistrarMovimientoContable } from "./useModalRegistrarMovimientoContable";
import { RegistrarMovimeintoContableSchema } from "../../schema/registrar-movimiento-contable.schema";
import { CustomDatePicker } from "modules/public-funds/modules/simulator/atoms/CustomDatePicker";
import { CurrencyInput } from "@ui/Atoms/CurrencyInput/CurrencyInput";

// const TIPO_DH_OPTIONS = [
//     { value: "D", label: "D" },
//     { value: "H", label: "H" }
// ];

interface Props {
    open: boolean;
    onClose: () => void;
    patrimonio: string;
    initialValues?: Partial<RegistrarMovimeintoContableSchema>;
}

export const ModalRegistrarMovimientoContable = ({
    open,
    onClose,
    patrimonio,
    initialValues
}: Props) => {

    const {
        control,
        handleSubmit,
        isValid,
        isPending,
        errorMessage,

        transaccionList,
        filteredTransacciones,
        searchTransaccion,
        handleSearchTransaccion,
        isFetchingTransacciones,

        // monedasList,
        // isFetchingMonedas,

        // monedaSeleccionada,

        fields,
        reglas,
        esMultiCuenta,
        isFetchingConfig,
        tipoCambioActivo,
        canSubmit,
        totalDebe,
            totalHaber,
            isFetchingReferencia,
            cuentasEnDolares,
            detallesWatch,
            tipoCambioWatch,
            totalDebeMe,
        totalHaberMe,
    } = useModalRegistrarMovimientoContable(patrimonio, open, onClose, initialValues);

    const tieneMonedaExtranjera = reglas.some(r => r.moneda !== undefined && r.moneda !== 1);

    return (
        <CustomModal width="760px" open={open} onClose={onClose}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="font-medium text-xl text-blue-400 lg:text-3xl">
                    Registrar Movimiento Contable
                </h3>

                { errorMessage && (
                    <Alert severity="error">
                        { errorMessage }
                    </Alert>
                )}

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <CustomInput
                        name="patrimonio"
                        label="Patrimonio"
                        control={ control }
                        width="100%"
                        disabled
                        variant="secondary"
                    />

                    <CustomSearchInput
                        name="transaccion"
                        label="Transacción"
                        control={ control }
                        width="100%"
                        options={
                            searchTransaccion.length >= 2 ? filteredTransacciones : transaccionList
                        }
                        onSearch={ handleSearchTransaccion }
                        loading={ isFetchingTransacciones }
                        placeholder="Digite la transacción"
                        variant="secondary"
                    />

                    <CustomInput
                        name="referencia"
                        label="Referencia"
                        control={ control }
                        width="100%"
                        type="number"
                        placeholder="Código referencia"
                        variant="secondary"
                        disabled
                        isLoading={ isFetchingReferencia }
                    />

                    <div className='text-blue-400'>
                        <span className='text-xs mb-2 block'>
                            Fecha
                        </span>
                        <CustomDatePicker
                            name="fechaIngreso"
                            control={control}
                            width='100%'
                            label=""
                        />
                    </div>

                    { isFetchingConfig && (
                        <div className="lg:col-span-2">
                            <Skeleton variant="rectangular" height={50} sx={{ borderRadius: "10px" }} />
                        </div>
                    )}

                    {/* { !isFetchingConfig && !esMultiCuenta && (
                        <CustomInput
                            name="monto"
                            label="Monto"
                            control={ control }
                            width="100%"
                            type="number"
                            placeholder="0.00"
                            variant="secondary"
                        />
                    )} */}

                    { !isFetchingConfig && esMultiCuenta && (
                        <div className="lg:col-span-2 flex flex-col gap-3">
                            <span className="text-xs text-blue-400">Montos por cuenta</span>

                            {/* Headers */}
                            <div className="flex items-center gap-3">
                                <span className="text-xs text-blue-300 flex-1">Cuenta</span>
                                <span className="text-xs text-blue-300 w-[90px] shrink-0">Moneda</span>
                                { tieneMonedaExtranjera && (
                                    <>
                                        <span className="text-xs text-blue-300 w-[110px] shrink-0">DEBE ME</span>
                                        <span className="text-xs text-blue-300 w-[110px] shrink-0">HABER ME</span>
                                    </>
                                )}
                                <span className="text-xs text-blue-300 w-[110px] shrink-0">DEBE</span>
                                <span className="text-xs text-blue-300 w-[110px] shrink-0">HABER</span>
                            </div>

                            {/* Filas */}
                            { fields.map((field, index) => {
                                const esDolar = cuentasEnDolares[index];
                                const debeMe  = Number(detallesWatch?.[index]?.debeMe  ?? 0);
                                const haberMe = Number(detallesWatch?.[index]?.haberMe ?? 0);
                                const tc      = Number(tipoCambioWatch ?? 1);

                                return (
                                    <div key={field.id} className="flex items-center gap-3">
                                        <span className="text-sm text-blue-400 flex-1">{ field.cuenta }</span>
                                        <span className="text-xs text-blue-300 w-[90px] shrink-0">
                                            { reglas[index]?.descripcionMoneda ?? "-" }
                                        </span>

                                        { tieneMonedaExtranjera && (
                                            <>
                                                { esDolar ? (
                                                    <CurrencyInput
                                                        name={ `detalles.${index}.debeMe` as any }
                                                        control={ control }
                                                        width="110px"
                                                        maxDecimals={2}
                                                        placeholder="0.00"
                                                    />
                                                ) : (
                                                    <span className="w-[110px] shrink-0" />
                                                )}
                                                { esDolar ? (
                                                    <CurrencyInput
                                                        name={ `detalles.${index}.haberMe` as any }
                                                        control={ control }
                                                        width="110px"
                                                        maxDecimals={2}
                                                        placeholder="0.00"
                                                    />
                                                ) : (
                                                    <span className="w-[110px] shrink-0" />
                                                )}
                                            </>
                                        )}

                                        { esDolar ? (
                                            <CurrencyInput
                                                name={ `detalles.${index}.debe` as any }
                                                control={ control }
                                                width="110px"
                                                maxDecimals={2}
                                                disabled
                                            />
                                        ) : (
                                            <CurrencyInput
                                                name={ `detalles.${index}.debe` as any }
                                                control={ control }
                                                width="110px"
                                                maxDecimals={2}
                                            />
                                        )}

                                        { esDolar ? (
                                            <CurrencyInput
                                                name={ `detalles.${index}.haber` as any }
                                                control={ control }
                                                width="110px"
                                                maxDecimals={2}
                                                disabled
                                            />
                                        ) : (
                                            <CurrencyInput
                                                name={ `detalles.${index}.haber` as any }
                                                control={ control }
                                                width="110px"
                                                maxDecimals={2}
                                            />
                                        )}
                                    </div>
                                );
                            })}

                            {/* Fila de totales */}
                            { fields.length > 0 && (
                                <div className="flex items-center gap-3 border-t border-blue-200 pt-2 mt-1">
                                    <span className="text-xs font-semibold text-blue-400 flex-1">TOTAL</span>
                                    <span className="w-[90px] shrink-0" />
                                    
                                    { tieneMonedaExtranjera && (
                                        <>
                                            <span className="text-xs font-semibold text-blue-400 w-[110px] shrink-0 text-right pr-2">
                                                { Number(totalDebeMe.toFixed(2)).toLocaleString("en-US", { minimumFractionDigits: 2 }) }
                                            </span>
                                            <span className="text-xs font-semibold text-blue-400 w-[110px] shrink-0 text-right pr-2">
                                                { Number(totalHaberMe.toFixed(2)).toLocaleString("en-US", { minimumFractionDigits: 2 }) }
                                            </span>
                                        </>
                                    )}
                                    <span className="text-xs font-semibold text-blue-400 w-[110px] shrink-0 text-right pr-2">
                                        { Number(totalDebe.toFixed(2)).toLocaleString("en-US", { minimumFractionDigits: 2 }) }
                                    </span>
                                    <span className="text-xs font-semibold text-blue-400 w-[110px] shrink-0 text-right pr-2">
                                        { Number(totalHaber.toFixed(2)).toLocaleString("en-US", { minimumFractionDigits: 2 }) }
                                    </span>
                                </div>
                            )}
                        </div>
                    )}

                    { tipoCambioActivo && (
                        <div className="text-blue-400">
                            <span className="text-xs mb-2 block">Tipo de cambio</span>
                            <CurrencyInput
                                name="tipoCambio"
                                control={ control }
                                width="100%"
                                maxDecimals={3}
                                placeholder="1.000"
                            />
                        </div>
                    )}
                    
                    <div className="lg:col-span-2">
                        <CustomInput
                            name="descripcion"
                            label="Descripción"
                            control={ control }
                            width="100%"
                            placeholder="Descripción del comprobante"
                            variant="secondary"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-y-2 lg:grid-cols-2 lg:gap-x-6">
                    <CustomButton
                        variant="outline"
                        type="button"
                        onClick={ onClose }
                        disabled={ isPending }
                    >
                        Cancelar
                    </CustomButton>

                    <CustomButton
                        type="submit"
                        disabled={ !isValid || isPending || !canSubmit }
                    >
                        { isPending ? "Ejecutando..." : "Ejecutar" }
                    </CustomButton>
                </div>
            </form>
        </CustomModal>
    );
}