import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomDatePickerClearable } from "@ui/Atoms/CustomDatePicker/CustomDatePickerClearable";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { IRescueRegisterForm } from "../../interfaces/redemptions.interface";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";

interface Option {
  value: string;
  label: string;
}

interface RegisterRescueModalProps {
  open: boolean;
  registerForm: IRescueRegisterForm;
  participantOptions: Option[];
  registerFundOptions: Option[];
  registerPromoterOptions: Option[];
  rescueTypeOptions: Option[];
  accountTypeOptions: Option[];
  accountFileOptions: Option[];
  bankOptions: Option[];
  currencyOptions: Option[];
  today: string;
  onClose: () => void;
  onSave: () => void;
  onParticipantChange: (value: string) => void;
  onFundChange: (value: string) => void;
  onAccountInFileChange: (value: string) => void;
  onChangeField: (field: keyof IRescueRegisterForm, value: string) => void;
  onParticipantSearch?: (value: string) => void;
  loadingParticipants?: boolean;
}

interface RegisterRescueModalFormValues {
  codigoParticipe: string;
  codigoFondo: string;
  codigoPromotor: string;
  tipoRescate: string;
  ctaBancaria: string;
  cuentaFicha: string;
  bancoCodigo: string;
  moneda: string;
  cantidad: string;
  bancoCC: string;
  bancoCCI: string;
  fechaEjecucion: string | null;
}

export const RegisterRescueModal = ({
  open,
  registerForm,
  participantOptions,
  registerFundOptions,
  registerPromoterOptions,
  rescueTypeOptions,
  accountTypeOptions,
  accountFileOptions,
  bankOptions,
  currencyOptions,
  today,
  onClose,
  onSave,
  onParticipantChange,
  onFundChange,
  onAccountInFileChange,
  onChangeField,
  onParticipantSearch,
  loadingParticipants = false,
}: RegisterRescueModalProps) => {
  const toSelectValue = (value: string) => (value === "0" ? "" : value);
  const fromSelectValue = (value: string) => (value === "" ? "0" : value);

  const { control, watch, setValue } = useForm<RegisterRescueModalFormValues>({
    defaultValues: {
      codigoParticipe: toSelectValue(registerForm.codigoParticipe),
      codigoFondo: toSelectValue(registerForm.codigoFondo),
      codigoPromotor: toSelectValue(registerForm.codigoPromotor),
      tipoRescate: toSelectValue(registerForm.tipoRescate),
      ctaBancaria: toSelectValue(registerForm.ctaBancaria),
      cuentaFicha: "",
      bancoCodigo: toSelectValue(registerForm.bancoCodigo),
      moneda: toSelectValue(registerForm.moneda),
      cantidad: registerForm.cantidad,
      bancoCC: registerForm.bancoCC,
      bancoCCI: registerForm.bancoCCI,
      fechaEjecucion: registerForm.fechaEjecucion || "",
    },
});

  const executionDate = watch("fechaEjecucion");
  const cantidad = watch("cantidad");
  const bancoCC = watch("bancoCC");
  const bancoCCI = watch("bancoCCI");

// Refs para evitar bucles infinitos - guardamos el valor previo del formulario
  const prevRegisterFormRef = useRef<string>("");
  const isUpdatingRef = useRef(false);

  const serializeForm = (form: IRescueRegisterForm) =>
    `${form.codigoParticipe}|${form.codigoFondo}|${form.codigoPromotor}|${form.tipoRescate}|${form.ctaBancaria}|${form.bancoCodigo}|${form.moneda}|${form.cantidad}|${form.bancoCC}|${form.bancoCCI}|${form.fechaEjecucion}`;

  useEffect(() => {
    // Evitar actualización si ya estamos en proceso de actualizar (evitar bucle infinito)
    if (isUpdatingRef.current) return;
    
    const serialized = serializeForm(registerForm);
    if (prevRegisterFormRef.current !== serialized) {
      prevRegisterFormRef.current = serialized;
      isUpdatingRef.current = true;
      setValue("codigoParticipe", toSelectValue(registerForm.codigoParticipe));
      setValue("codigoFondo", toSelectValue(registerForm.codigoFondo));
      setValue("codigoPromotor", toSelectValue(registerForm.codigoPromotor));
      setValue("tipoRescate", toSelectValue(registerForm.tipoRescate));
      setValue("ctaBancaria", toSelectValue(registerForm.ctaBancaria));
      setValue("bancoCodigo", toSelectValue(registerForm.bancoCodigo));
      setValue("moneda", toSelectValue(registerForm.moneda));
      setValue("cantidad", registerForm.cantidad);
      setValue("bancoCC", registerForm.bancoCC);
      setValue("bancoCCI", registerForm.bancoCCI);
      setValue("fechaEjecucion", registerForm.fechaEjecucion || "");
      
      // Resetear el flag después de un pequeño delay para permitir que React procese
      setTimeout(() => {
        isUpdatingRef.current = false;
      }, 0);
    }
  }, [registerForm, setValue]);

useEffect(() => {
    // Only sync field changes that originate from user input, not from parent's programmatic changes
    if (isUpdatingRef.current) return;
    if ((executionDate ?? "") !== registerForm.fechaEjecucion) {
      onChangeField("fechaEjecucion", executionDate ?? "");
    }
  }, [executionDate, onChangeField, registerForm.fechaEjecucion]);

  useEffect(() => {
    if (isUpdatingRef.current) return;
    if ((cantidad ?? "") !== registerForm.cantidad) {
      onChangeField("cantidad", cantidad ?? "");
    }
  }, [cantidad, onChangeField, registerForm.cantidad]);

  useEffect(() => {
    if (isUpdatingRef.current) return;
    if ((bancoCC ?? "") !== registerForm.bancoCC) {
      onChangeField("bancoCC", bancoCC ?? "");
    }
  }, [bancoCC, onChangeField, registerForm.bancoCC]);

  useEffect(() => {
    if (isUpdatingRef.current) return;
    if ((bancoCCI ?? "") !== registerForm.bancoCCI) {
      onChangeField("bancoCCI", bancoCCI ?? "");
    }
  }, [bancoCCI, onChangeField, registerForm.bancoCCI]);

  return (
    <CustomModal open={open} onClose={onClose} width='900px' className='p-6'>
      <h3 className='text-2xl font-bold text-blue-400 mb-4'>Registro de solicitud de rescate</h3>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 py-2 max-h-[70vh] overflow-auto pr-1'>
<div className='md:col-span-2'>
          <CustomSearchInput
            name='codigoParticipe'
            control={control}
            label='Partícipe'
            options={participantOptions}
            width='100%'
            placeholder='-- Seleccione --'
            onOptionSelect={(option) => onParticipantChange(fromSelectValue(option?.value ?? ""))}
            onSearch={onParticipantSearch}
            loading={loadingParticipants}
          />
        </div>

        <div>
          <CustomSearchInput
            name='codigoFondo'
            control={control}
            label='Fondo mutuo'
            options={registerFundOptions}
            width='100%'
            placeholder='-- Seleccione --'
            onOptionSelect={(option) => onFundChange(fromSelectValue(option?.value ?? ""))}
          />
        </div>

        <div>
          <CustomSearchInput
            name='codigoPromotor'
            control={control}
            label='Funcionario'
            options={registerPromoterOptions}
            width='100%'
            placeholder='-- Seleccione --'
            onOptionSelect={(option) => onChangeField("codigoPromotor", fromSelectValue(option?.value ?? ""))}
            disabled
          />
        </div>

        <div>
          <CustomSearchInput
            name='tipoRescate'
            control={control}
            label='Tipo de rescate'
            options={rescueTypeOptions}
            width='100%'
            placeholder='-- Seleccione --'
            onOptionSelect={(option) => onChangeField("tipoRescate", fromSelectValue(option?.value ?? ""))}
          />
        </div>

        {Number(registerForm.tipoRescate) > 1 && (
          <div>
            <CustomInput
              name='cantidad'
              label='Cantidad'
              control={control}
              width='100%'
              type='number'
            />
          </div>
        )}

        <div>
          <CustomSearchInput
            name='ctaBancaria'
            control={control}
            label='Cuenta bancaria'
            options={accountTypeOptions}
            width='100%'
            placeholder='-- Seleccione --'
            onOptionSelect={(option) => onChangeField("ctaBancaria", fromSelectValue(option?.value ?? ""))}
          />
        </div>

        {Number(registerForm.ctaBancaria) === 1 && (
          <div>
            <CustomSearchInput
              name='cuentaFicha'
              control={control}
              label='Cuenta en ficha'
              options={accountFileOptions}
              width='100%'
              placeholder='-- Seleccione --'
              onOptionSelect={(option) => onAccountInFileChange(option?.value ?? "")}
            />
          </div>
        )}

        <div>
          <CustomSearchInput
            name='bancoCodigo'
            control={control}
            label='Banco'
            options={bankOptions}
            width='100%'
            placeholder='-- Seleccione --'
            onOptionSelect={(option) => onChangeField("bancoCodigo", fromSelectValue(option?.value ?? ""))}
          />
        </div>

        <div>
          <CustomInput
            name='bancoCC'
            label='Nro. de cuenta'
            control={control}
            width='100%'
          />
        </div>

        <div>
          <CustomSearchInput
            name='moneda'
            control={control}
            label='Moneda'
            options={currencyOptions}
            width='100%'
            placeholder='-- Seleccione --'
            onOptionSelect={(option) => onChangeField("moneda", fromSelectValue(option?.value ?? ""))}
          />
        </div>

        <div>
          <CustomInput
            name='bancoCCI'
            label='CCI'
            control={control}
            width='100%'
          />
        </div>

        <div>
          <CustomDatePickerClearable
            name='fechaEjecucion'
            label='Fecha de ejecución'
            control={control}
            width='100%'
            minDate={today}
          />
        </div>
      </div>

      <div className='flex justify-end gap-3 mt-4'>
        <CustomButton variant='outline' sizes='sm' className='h-10' type='button' onClick={onClose}>Cancelar</CustomButton>
        <CustomButton variant='primary' sizes='sm' className='h-10' type='button' onClick={onSave}>Guardar</CustomButton>
      </div>
    </CustomModal>
  );
};
