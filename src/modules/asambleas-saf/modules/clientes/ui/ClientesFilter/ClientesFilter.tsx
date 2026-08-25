import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { AddSquareIcon, SearchIcon } from "@global/icons";
import { useClientesContext } from "../../provider/ClientesProvider";
import { useClientesFilter } from "./useClientesFilter";
import { HABILITACION_CP } from "../../const/client-config";
import { CycleIcon } from "@global/icons/CycleIcon";

export const ClientesFilter = () => {

    const {
        control,
        handleSubmit,
        participantList,
        isFetchingParticipantList,
        officialList,
        isFetchingOfficialList,
        isValid,
        onSelectOfficial,
        selectedOfficial,
        handleActualizar
    } = useClientesFilter();

    const { modalAddClienteFirmante: { openModal: openAddPuntoAgendaModal }, listClientConfigCP, openModalRegisterMassive } = useClientesContext();

    return (
        <div className='bg-white rounded-[10px] w-full mx-auto mt-4'>
            <form
                onSubmit={handleSubmit}
                className='px-[15px] py-4 lg:px-[26px]'>
                <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>
                    <CustomSearchInput
                        name='officialCode'
                        label='Funcionarios'
                        options={officialList}
                        placeholder='Buscar funcionario'
                        loading={isFetchingOfficialList}
                        control={control}
                        width='100%'
                        onSelect={onSelectOfficial}
                    />
                    <CustomDatePicker
                        control={control}
                        name='closingDate'
                        label='Fecha de cierre'
                        width='100%'
                    />
                    <CustomSearchInput
                        control={control}
                        name="cpEnabled"
                        label="Genera Carta Poder"
                        width="100%"
                        options={HABILITACION_CP}
                    />
                    <CustomSearchInput
                        name='clientCode'
                        label='Partícipe'
                        options={participantList}
                        placeholder='Buscar partícipe'
                        loading={isFetchingParticipantList}
                        control={control}
                        width='100%'
                    />
                </div>


                <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-center gap-y-4 gap-x-6 mt-4 xl:max-w-[100%] xl:ml-auto">

                    {/* Grupo 1 – Izquierda */}
                    <div className="grid grid-cols-1">
                        <CustomButton
                            variant="primary"
                            sizes="sm"
                            type="button"
                            className="h-10"
                            disabled={!isValid}
                            onClick={handleActualizar}
                        >
                            <CycleIcon iconColor="#f8f4f4ff" />
                            Actualizar
                        </CustomButton>
                    </div>

                    {/* Spacer */}
                    <div className="hidden lg:block" />

                    {/* Grupo 2 – Derecha */}
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-4">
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
                            variant='success'
                            sizes='sm'
                            type='button'
                            className='h-10'
                            onClick={openAddPuntoAgendaModal}
                        >
                            <AddSquareIcon className='text-base text-white' />
                            Agregar
                        </CustomButton>
                        <CustomButton
                            variant='outline-icon'
                            sizes='sm'
                            type='button'
                            className='h-10 gap-x-2.5'
                            disabled={listClientConfigCP.length === 0}
                            onClick={() => openModalRegisterMassive(listClientConfigCP, selectedOfficial)}
                        >
                            <AddSquareIcon className='text-base text-blue' />
                            Registrar Masivo
                        </CustomButton>
                    </div>
                </div>

            </form>
        </div>
    );
}
