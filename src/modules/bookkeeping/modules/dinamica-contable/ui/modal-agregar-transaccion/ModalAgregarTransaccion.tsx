import { Control, Controller } from "react-hook-form";
import { useCuentaContableRow } from "../../hooks/useCuentaContableRow";
import { useBancoRow } from "../../hooks/useBancoRow";
import { AddSquareIcon, CancelCircleIcon } from "@global/icons";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { useModalAgregarTransaccion } from "./useModalAgregarTransaccion";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { TextField } from "@mui/material";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "modules/public-funds/modules/simulator/atoms/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";

interface ICuentaRowProps {
    prefix: 'debe' | 'haber';
    index: number;
    canRemove: boolean;
    onRemove: () => void;
    patrimonio: string;
    control: Control<any>;
}

const CuentaRow = ({ prefix, index, canRemove, onRemove, patrimonio, control }: ICuentaRowProps) => {
    const {
        cuentaContableList, filteredCuentaContable,
        searchCuentaContable, handleSearchCuentaContable, isFetchingCuentasContables,
    } = useCuentaContableRow(patrimonio);

    const {
        bancoList, filteredBanco,
        searchBanco, handleSearchBanco, isFetchingBancos,
    } = useBancoRow(patrimonio);

    return (
        <div className="flex flex-col gap-3 p-3 border border-gray-100 rounded-lg bg-white">
            <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-400">Cuenta #{index + 1}</span>
                {canRemove && (
                    <button
                        type="button"
                        onClick={onRemove}
                        className="text-red-400 hover:text-red-600 px-2 py-1 rounded hover:bg-red-50"
                    >
                        <CancelCircleIcon color="#F54927" />
                    </button>
                )}
            </div>
            <CustomSearchInput
                name={`${prefix}[${index}].cuenta` as any}
                label="Cuenta contable"
                control={control}
                width="100%"
                // options={searchCuentaContable.length >= 1 ? filteredCuentaContable : cuentaContableList}
                options={searchCuentaContable.length >= 2 ? filteredCuentaContable : []}
                onSearch={handleSearchCuentaContable}
                loading={isFetchingCuentasContables}
                placeholder="Digite su número de cuenta"
                variant="secondary"
            />
            <CustomSearchInput
                name={`${prefix}[${index}].banco` as any}
                label="Banco"
                control={control}
                width="100%"
                options={searchBanco.length >= 1 ? filteredBanco : bancoList}
                onSearch={handleSearchBanco}
                loading={isFetchingBancos}
                placeholder="Digite su banco"
                variant="secondary"
            />
        </div>
    );
};

interface IModalAgregarTransaccionProps {
    open?: boolean;
    onClose?: () => void;
    patrimonioSeleccionado?: string;
    monedaSeleccionada?: string;
}

export const ModalAgregarTransaccion = ({
    open, onClose, patrimonioSeleccionado, monedaSeleccionada,
}: IModalAgregarTransaccionProps) => {

    const {
        control, handleSubmit,
        debeCount, haberCount,
        handleAddRow, handleRemoveRow,
        isSubmitting, patrimonio,

        monedasList, isFetchingMonedas
    } = useModalAgregarTransaccion(onClose, open, patrimonioSeleccionado, monedaSeleccionada);

    const debeRows = Array.from({ length: debeCount }, (_, i) => i);
    const haberRows = Array.from({ length: haberCount }, (_, i) => i);

    return (
        <CustomModal width="1100px" open={open} onClose={onClose}>
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>

                <h3 className="font-medium text-xl text-blue-400 lg:text-3xl">
                    Nueva transacción
                </h3>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

                    <div className="relative">
                        <CustomInput
                            name='codigoTransaccion' 
                            label='Código de transacción'
                            variant='secondary' 
                            control={ control } 
                            width='100%'
                            placeholder='Digite el código de transacción' 
                            maxLength={ 200 }
                        />
                    </div>

                    {/* <Controller
                        name="codigoTransaccion"
                        control={control}
                        render={({ field, fieldState }) => (
                            <TextField
                                {...field}
                                label="Código de transacción"
                                type="number"
                                fullWidth
                                size="small"
                                error={Boolean(fieldState.error)}
                                helperText={fieldState.error?.message}
                            />
                        )}
                    /> */}

                    <div className="relative">
                        <CustomInput
                            name='nombre' 
                            label='Nombre de la transacción'
                            variant='secondary' 
                            control={ control } 
                            width='100%'
                            placeholder='Digite el nombre de la transacción' 
                            maxLength={ 200 }
                        />
                    </div>

                    <div className="relative">
                        <CustomSelectForms
                            name={'moneda'}
                            label="Moneda"
                            control={control}
                            options={monedasList}
                            isLoading={isFetchingMonedas}
                            width="100%"
                            variant="secondary"
                        />

                    </div>

                    {/* <Controller
                        name="nombre"
                        control={control}
                        render={({ field, fieldState }) => (
                            <TextField
                                {...field}
                                label="Nombre de la transacción"
                                fullWidth
                                size="small"
                                error={Boolean(fieldState.error)}
                                helperText={fieldState.error?.message}
                            />
                        )}
                    /> */}
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

                    <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between border-b-2 border-blue-400 pb-1">
                            <h4 className="font-semibold text-blue-400 text-lg tracking-wide">DEBE</h4>
                            <span className="text-xs text-gray-400">{debeRows.length} cuenta(s)</span>
                        </div>
                        {debeRows.map((_, i) => (
                            <CuentaRow
                                key={`debe-${i}`}
                                prefix="debe"
                                index={i}
                                canRemove={debeRows.length > 1}
                                onRemove={() => handleRemoveRow('debe')}
                                patrimonio={patrimonio}
                                control={control}
                            />
                        ))}
                        <button
                            type="button"
                            onClick={() => handleAddRow('debe')}
                            className="flex items-center justify-center gap-2 w-full py-2 border-2 border-dashed border-blue-300 rounded-lg text-blue-400 hover:border-blue-400 hover:bg-blue-50 transition-all text-sm font-medium"
                        >
                            <AddSquareIcon /> Agregar cuenta
                        </button>
                    </div>

                    <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between border-b-2 border-emerald-400 pb-1">
                            <h4 className="font-semibold text-emerald-500 text-lg tracking-wide">HABER</h4>
                            <span className="text-xs text-gray-400">{haberRows.length} cuenta(s)</span>
                        </div>
                        {haberRows.map((_, i) => (
                            <CuentaRow
                                key={`haber-${i}`}
                                prefix="haber"
                                index={i}
                                canRemove={haberRows.length > 1}
                                onRemove={() => handleRemoveRow('haber')}
                                patrimonio={patrimonio}
                                control={control}
                            />
                        ))}
                        <button
                            type="button"
                            onClick={() => handleAddRow('haber')}
                            className="flex items-center justify-center gap-2 w-full py-2 border-2 border-dashed border-emerald-300 rounded-lg text-emerald-500 hover:border-emerald-400 hover:bg-emerald-50 transition-all text-sm font-medium"
                        >
                            <AddSquareIcon /> Agregar cuenta
                        </button>
                    </div>

                </div>

                <div className="grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2">
                    <CustomButton variant="outline" type="button" onClick={onClose}>
                        Cancelar
                    </CustomButton>
                    <CustomButton type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Guardando..." : "Registrar"}
                    </CustomButton>
                </div>

            </form>
        </CustomModal>
    );
};