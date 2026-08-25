import { AddSquareIcon, SearchIcon } from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomDatePickerClearable } from "@ui/Atoms/CustomDatePicker/CustomDatePickerClearable";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { Control } from "react-hook-form";

interface Option {
  value: string;
  label: string;
}

export interface RedemptionsFilterFormValues {
  participant: string;
  status: string;
  fund: string;
  executionDate: string | null;
  registerDate: string | null;
}

interface RedemptionsFiltersProps {
  control: Control<RedemptionsFilterFormValues>;
  participantOptions: Option[];
  filterStateOptions: Option[];
  filterFundOptions: Option[];
  loadingParticipants?: boolean;
  canCreate: boolean;
  onCreateRequest: () => void;
  onReset: () => void;
  onParticipantSearch?: (searchTerm: string) => void;
}

export const RedemptionsFilters = ({
  control,
  participantOptions,
  filterStateOptions,
  filterFundOptions,
  loadingParticipants,
  canCreate,
  onCreateRequest,
  onReset,
  onParticipantSearch,
}: RedemptionsFiltersProps) => {
  return (
    <div className='bg-white rounded-[10px] w-full'>
      <div className='px-[15px] py-4 lg:px-[26px]'>
        <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>
          <div className='lg:col-span-2'>
            <CustomSearchInput
              name='participant'
              label='Partícipe'
              options={participantOptions}
              control={control}
              width='100%'
              placeholder='-- Seleccione --'
              loading={loadingParticipants}
              onSearch={onParticipantSearch}
            />
          </div>

          <CustomSearchInput
            name='status'
            label='Estado'
            options={filterStateOptions}
            control={control}
            width='100%'
            placeholder='-- Seleccione --'
          />

          <CustomSearchInput
            name='fund'
            label='Fondo mutuo'
            options={filterFundOptions}
            control={control}
            width='100%'
            placeholder='-- Seleccione --'
          />

          <CustomDatePickerClearable
            name='executionDate'
            label='Fecha de ejecución'
            control={control}
            width='100%'
            clearable
          />

          <CustomDatePickerClearable
            name='registerDate'
            label='Fecha de registro'
            control={control}
            width='100%'
            clearable
          />

          <div className='col-span-2 lg:col-span-2 lg:col-start-3 grid grid-cols-2 items-center lg:flex lg:justify-end gap-x-4 gap-y-4'>
            <CustomButton variant='primary' sizes='sm' type='submit' className='h-10'>
              <SearchIcon className='text-base text-white' />
              Buscar
            </CustomButton>
            <CustomButton
              variant='outline'
              sizes='sm'
              type='button'
              className='h-10'
              onClick={onReset}
            >
              Limpiar
            </CustomButton>
            {canCreate && (
              <CustomButton variant='success' sizes='sm' type='button' className='h-10 gap-x-2.5' onClick={onCreateRequest}>
                <AddSquareIcon className='text-base' />
                Generar solicitud
              </CustomButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
