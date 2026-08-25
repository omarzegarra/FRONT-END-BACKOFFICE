import { useState } from "react"
import { IDetailComponentConfig } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton"
import { useRenovation3420Panel } from "./useRenovation3420Panel"
import { CheckIcon, InfoCircleIcon, NotificationIcon } from "@global/icons"
import { PROFILES_FUNDEXPIRATION } from "modules/public-funds/modules/clients-fund-expiration/const"
import { ModalWatchDecision } from "modules/public-funds/modules/clients-fund-expiration/ui/ModalWatchDecision/ModalWatchDecision"

interface IProps {
    componentsConfig: IDetailComponentConfig[]
    showAddAmount: boolean
    viewMode?: boolean
}

export const Renovation3420Panel = ({ componentsConfig, showAddAmount, viewMode = false }: IProps) => {

    const {
        control,
        setValue,
        fields,
        handleSubmit,
        activeConfigs,
        getValues,
        handleBackPanel,
        isValidForm,
        isSummarizeAmount,
        calculateOperationAmount,
        isValid,
        errors,
        profile,
        handleWatchOperation
    } = useRenovation3420Panel(componentsConfig)

    const [isWatchModalOpen, setIsWatchModalOpen] = useState(false)

    const handleConfirmWatchDecision = (observation: string) => {
        handleWatchOperation(observation)
        setIsWatchModalOpen(false)
    }

    return (
        <>
        <form onSubmit={handleSubmit} className="space-y-4">

            {activeConfigs.map((config, index) => {
                const DetailComponentTsx = config.detailComponent
                return (
                    <DetailComponentTsx
                        key={fields[index]?.id ?? index}
                        control={control}
                        setValue={setValue}
                        index={index}
                        componentConfig={config.componentRules}
                        getValues={getValues}
                        calculateOperationAmount={calculateOperationAmount}
                        errors={errors}
                        viewMode={viewMode}
                    />
                )
            })}

            {!isSummarizeAmount &&
                <div className="bg-[#FFFDE7] border border-[#FFFF00] rounded-[8px] p-3 space-y-4">
                    <div className="flex items-start gap-3">
                        <NotificationIcon color="warning" />
                        <p className="text-sm text-gray-400">La suma de los importes debe ser igual al monto neto. Corrige los importes ingresados para continuar.</p>
                    </div>
                </div>
            }


            {profile === PROFILES_FUNDEXPIRATION.TREASURY
                ? <div className="flex items-center justify-center gap-6 py-2">
                    <CustomButton variant="danger" sizes="sm" type="button" className="w-48"
                        onClick={() => setIsWatchModalOpen(true)}>
                        OBSERVAR
                    </CustomButton>
                    <CustomButton variant="primary" sizes="sm" type="submit" className="w-48"
                        disabled={!isValidForm || !isValid}
                    >
                        <CheckIcon className="text-base text-white" />
                        CONFIRMAR
                    </CustomButton>
                </div>
                : profile === PROFILES_FUNDEXPIRATION.COMMERCIAL
                    ? !viewMode &&
                    <div className="flex items-center justify-center gap-6 py-2">
                        <CustomButton variant="outline" sizes="sm" type="button" className="w-48"
                            onClick={() => handleBackPanel()}>
                            CANCELAR
                        </CustomButton>
                        <CustomButton variant="primary" sizes="sm" type="submit" className="w-48"
                            disabled={!isValidForm || !isValid}
                        >
                            GUARDAR
                        </CustomButton>
                    </div>
                    : <></>
            }

        </form>

        <ModalWatchDecision
            isOpen={isWatchModalOpen}
            onClose={() => setIsWatchModalOpen(false)}
            onConfirm={handleConfirmWatchDecision}
        />
        </>
    )
}
