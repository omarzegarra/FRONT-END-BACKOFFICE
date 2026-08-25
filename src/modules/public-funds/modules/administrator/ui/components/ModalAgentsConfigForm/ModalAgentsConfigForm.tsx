import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomMultipleSelect } from "@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { formatObjToOptionsSelect } from "modules/public-funds/modules/simulator/utils/formatUtils";
import { CURRENCIES } from "../../../const/SetupFundConst";
import { useModalAgentsConfigForm } from "./useModalAgentsConfigForm";
import { formatListOptionsAgtCol } from "../../../adapter/setup-fund.adapter";
import { useSetupFundContext } from "../../../provider/SetupFundProvider";
import { Typography } from "@mui/material";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";

interface IModalAgentsConfigForm {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalAgentsConfigForm = ({
    isOpen,
    onClose,
}: IModalAgentsConfigForm) => {

    const { 
        control, 
        handleSubmit, 
        onConfirmAction,
        onCloseConfirm, 
        modalMethods,
    } = useModalAgentsConfigForm();
    const { colocAgents, agentColByFundReq } = useSetupFundContext();

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width='600px'
        >
            <form
                onSubmit={handleSubmit}
                className='px-4 py-4'>

                <h3 className='font-bold text-[20px] text-blue-400 lg:text-[32px] mb-[20px]'>
                    {"Fondo " + agentColByFundReq.fundCode + " - Colocaciones"}
                </h3>

                <div className="grid grid-cols-1 gap-y-[1px] gap-x-5">
                    <Typography component="label" variant="secondaryLabel">
                        Agentes Colocadores Asignados
                    </Typography>
                    <CustomMultipleSelect
                        name={"agentColIds"}
                        placeholder='--Seleccione--'
                        control={control}
                        items={formatListOptionsAgtCol(colocAgents)}
                        isMultiSelect={true}
                        height='h-[100px]'
                        hasSelectAll={true}
                    />

                </div>
                <div
                    className={`grid grid-cols-1 gap-y-[10px] gap-x-5 mt-[30px] sm:grid-cols-2`}
                >
                    <CustomButton
                        type="button"
                        variant="outline"
                        onClick={onClose}
                    >
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        type="submit"
                    >
                        Guardar
                    </CustomButton>
                </div>
            </form>

            <CustomModalConfirmation
                onClose={onCloseConfirm}
                open={modalMethods.open}
                onConfirm={onConfirmAction}
                title='Confirmar Registro'
                content='¿Está seguro que desea grabar el registro?'
                question=''
            />

        </CustomModal>
    );
};
