import { CustomModal } from "@ui/CustomModal/CustomModal";
import { DISTRI_UTILIDADES_FONDOS, TYPE_COLOCATION_FONDOS } from "modules/public-funds/const";
import { useGetFundProcessById } from "../../hooks/useGetFundProcessById";
import { Skeleton } from "@mui/material";

interface IModalFundExpirationInfo {
    isOpen: boolean;
    onClose: () => void;
    fundProcessId: string;
}

export const ModalFundExpirationInfo = ({
    isOpen,
    onClose,
    fundProcessId,
}: IModalFundExpirationInfo) => {

    const { fundProcessConfig, isFetchingFundProcessConfig} = useGetFundProcessById(fundProcessId);

    const fields = [
        { label: "Colocación", value: fundProcessConfig?.placementType ? TYPE_COLOCATION_FONDOS[fundProcessConfig.placementType] : '-' },
        { label: "Plazo (Años)", value: fundProcessConfig?.term || '-' },
        { label: "Dist. Utilidad", value: fundProcessConfig?.utilityDistribution ? DISTRI_UTILIDADES_FONDOS[fundProcessConfig.utilityDistribution] : '-' },
        { label: "V.C. Nominal", value: fundProcessConfig?.nominalQuotaValue || '-' },
        { label: "Tasa (TEA)", value: fundProcessConfig?.rate || '-' },
        { label: "V.C. Vencimiento", value: fundProcessConfig?.expirationQuoteValue || '-' },
        { label: "F. Vencimiento", value: fundProcessConfig?.expirationDate || '-' },
        { label: "F. Duración Legal", value: fundProcessConfig?.durationDate || '-' },
        { label: "F. Pago", value: fundProcessConfig?.paymentDate || '-' },
    ];

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width='650px'
        >
            <div className="px-3">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 shadow-sm mb-5 mt-4">
                    <div className="space-y-1 mb-4 w-full">
                        <h2 className="text-lg text-center font-semibold text-slate-800">
                            DATOS VENCIMIENTO FINALIZADO
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-slate-700">
                        {fields.map((field, index) => (
                            <div key={index} className="grid grid-cols-[10rem,1fr] gap-x-2 items-center leading-relaxed">
                                <span className="font-medium text-slate-800">{field.label}:</span>
                                {isFetchingFundProcessConfig
                                    ? <Skeleton
                                            variant='rectangular'
                                            height={15}
                                    />
                                    : <span>{field.value}</span>
                                }
                            </div>
                        ))}
                    </div>
                </div>

                <button
                    className="btn-blue w-full font-medium text-lg h-[44px]"
                    onClick={onClose}
                >
                    REGRESAR
                </button>
            </div>
        </CustomModal>
    );
};
