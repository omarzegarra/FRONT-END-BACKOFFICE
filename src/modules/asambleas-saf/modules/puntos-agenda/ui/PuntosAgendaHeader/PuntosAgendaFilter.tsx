import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { usePuntosAgendaFilter } from "./usePuntosAgendaFilter";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { AddSquareIcon, DocumentUploadIcon, SearchIcon } from "@global/icons";
import { usePuntosAgendaContext } from "../../provider/PuntosAgendaProvider";

export const PuntosAgendaFilter = () => {

  const {
    control,
    handleSubmit,
    fundList,
    isFetchingFundList,
    isValid,
    handleExportExcel
  } = usePuntosAgendaFilter();

  const {modalAddPuntoAgenda: {openModal: openAddPuntoAgendaModal}} = usePuntosAgendaContext();

  return (
    <div className='bg-white rounded-[10px] w-[80%] mx-auto mt-4'>
      <form
        onSubmit={handleSubmit}
        className='px-[15px] py-4 lg:px-[26px]'>
        <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>
          <CustomDatePicker
            control={control}
            name='year'
            label='Fecha'
            view="year"
            width='100%'
          />
          <CustomSearchInput
            name='fundCode'
            label='Fondo de inversión'
            options={fundList}
            placeholder='Buscar fondo'
            loading={isFetchingFundList}
            control={control}
            width='100%'
          />
        </div>
        <div className='grid grid-cols-2 items-center lg:flex lg:justify-end xl:max-w-[80%] xl:ml-auto gap-x-4 gap-y-4 mt-8'>
          <CustomButton
            variant='primary'
            sizes='sm'
            type='submit'
            className='h-10'
            disabled={!isValid}
          >
            <SearchIcon className='text-base text-white' />
            Buscar
          </CustomButton>
          <CustomButton
                                  variant='outline'
                                  sizes='sm'
                                  type='button'
                                  className='h-full gap-x-2.5'
                                  onClick={() => handleExportExcel()}
                                  >
                                  <DocumentUploadIcon className='text-base' fill="#154597" />
                                  Exportar
                              </CustomButton>
          <CustomButton
            variant='success'
            sizes='sm'
            type='button'
            className='h-10'
            disabled={!isValid}
            onClick={openAddPuntoAgendaModal}
          >
            <AddSquareIcon className='text-base text-white' />
            Agregar
          </CustomButton>
        </div>
      </form>
    </div>
  );
}
