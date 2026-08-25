import { useConvocatoriaContext } from "../provider/ConvocatoriaProvider";
import ConvocatoriaFilters from "./ConvocatoriaMain/ConvocatoriaFilters"
import { ConvocatoriaTable } from "./ConvocatoriaMain/ConvocatoriaTable"
import { ModalUploadDocConv } from "./ModalUploadDocConv/ModalUploadDocConv";


export const GestionConvocatoria = () => {

    const { modalUploadDocConv } = useConvocatoriaContext();

    return (

        <>
            {
                modalUploadDocConv.open &&

                <ModalUploadDocConv
                    isOpen={modalUploadDocConv.open}
                    onClose={modalUploadDocConv.closeModal}
                />
            }

            <ConvocatoriaFilters />
            <ConvocatoriaTable />
        </>
    )

}