import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { useQuorumFilters } from "./useQuorumFilters"
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { SearchIcon } from "@global/icons";

const QuorumFilters = () => {

    const { control, handleSubmit,
        listFondosOpe,
        isFetchingListFondos
    } = useQuorumFilters();

    return (
        <div className='bg-white rounded-[10px] w-[80%] mt-2 mx-auto'>
            <form
                onSubmit={handleSubmit}
                className='px-[15px] py-4 lg:px-[26px]'>
                <div className='grid grid-cols-2 gap-x-[10px] gap-y-5 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-5'>

                    <CustomDatePicker
                        name='fCierre'
                        label='Fecha Cierre'
                        control={control}
                        width='100%'
                    //floatingLabelText={false}
                    />

                    <div className="col-span-2">
                        <CustomSearchInput
                            name='codFon'
                            label='Fondo'
                            options={listFondosOpe}
                            placeholder='Seleccionar Fondo'
                            loading={isFetchingListFondos}
                            control={control}
                            width='100%'
                        //variant='secondary'
                        />
                    </div>

                    <div></div>

                    <CustomButton
                        variant='primary'
                        sizes='sm'
                        type='submit'
                        className='h-full'
                    >
                        <SearchIcon className='text-base text-white' />
                        Buscar
                    </CustomButton>
                </div>

            </form>
        </div>
    )
}

export default QuorumFilters