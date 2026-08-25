'use client';

import { Control } from "react-hook-form";
import { AppliedOperationsReportFiltersForm } from "../interfaces/applied-operations-report.interface";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { FileIcon } from "@global/icons";

interface AppliedOperationsReportFilterBoxProps {
  control: Control<AppliedOperationsReportFiltersForm>;
  submitFilters: (event?: React.BaseSyntheticEvent) => void;
  handleClean: () => void;
  handleGenerateReport: () => void;
  isGeneratingReport: boolean;
}

const ESTADO_OPTIONS = [
  { value: '', label: 'Todos' },
  { value: 'PAGADO', label: 'Pagado' },
  { value: 'PAGO-PARCIAL', label: 'Pago Parcial' },
];

export const AppliedOperationsReportFilterBox = ({
  control,
  submitFilters,
  handleClean,
  handleGenerateReport,
  isGeneratingReport,
}: AppliedOperationsReportFilterBoxProps) => {
  return (
    <section className='rounded-[20px] border border-[#E7EEF9] bg-white px-4 py-5 shadow-[0_6px_24px_rgba(17,100,231,0.04)] lg:px-5'>
      <form
        onSubmit={submitFilters}
        className='grid grid-cols-1 gap-x-5 gap-y-4 md:grid-cols-2 xl:grid-cols-4'
      >
        <CustomDatePicker
          name='fechaInicio'
          label='Fecha Inicio'
          control={control}
          labelClassName='mb-1 block'
          width='100%'
        />

        <CustomDatePicker
          name='fechaFin'
          label='Fecha Fin'
          control={control}
          labelClassName='mb-1 block'
          width='100%'
        />

        <CustomSelectForms
          name='estado'
          label='Estado'
          control={control}
          width='100%'
          options={ESTADO_OPTIONS}
          disabledDefaultValue={false}
        //   placeholder='Seleccione'
          labelClassName='mb-1 block'
        />

        <div className='flex items-end gap-2'>
          <CustomButton type='submit' className='flex-1'>
            Buscar
          </CustomButton>
          <CustomButton type='button' variant='outline' onClick={handleClean} className='flex-1'>
            Limpiar
          </CustomButton>
          <CustomButton
            type='button'
            variant='outline'
            onClick={handleGenerateReport}
            disabled={isGeneratingReport}
            className='flex items-center gap-1'
          >
            <FileIcon fontSize='small' />
            {isGeneratingReport ? 'Descargando...' : 'Reporte'}
          </CustomButton>
        </div>
      </form>
    </section>
  );
};