import { useState } from "react"
import { IDetailComponentConfig } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton"
import { useRenovationSafPanel } from "./useRenovationSafPanel"
import { CheckIcon, InfoCircleIcon, NotificationIcon } from "@global/icons"
import { PROFILES_FUNDEXPIRATION } from "modules/public-funds/modules/clients-fund-expiration/const"
import { ModalWatchDecision } from "modules/public-funds/modules/clients-fund-expiration/ui/ModalWatchDecision/ModalWatchDecision"

interface IProps {
    componentsConfig: IDetailComponentConfig[]
    showAddAmount: boolean
    viewMode?: boolean
}

export const RenovationSafPanel = ({ componentsConfig, showAddAmount, viewMode = false }: IProps) => {

    const {
        control,
        setValue,
        fields,
        handleSubmit,
        listOptionsByProcess,
        listAvailableFunds,
        handleAddOperation,
        handleDeleteOperation,
        canAddOperation,
        activeConfigs,
        calculateOperationAmount,
        getValues,
        usedRenovationTypes,
        handleBackPanel,
        isValidForm,
        isSummarizeAmount,
        isValid,
        errors,
        profile,
        handleWatchOperation
    } = useRenovationSafPanel(componentsConfig)

    const [isWatchModalOpen, setIsWatchModalOpen] = useState(false)

    const handleConfirmWatchDecision = (observation: string) => {
        handleWatchOperation(observation)
        setIsWatchModalOpen(false)
    }

    return (
        <>
            <form onSubmit={handleSubmit} className="space-y-4">
                {showAddAmount &&
                    <div>
                        <hr className="border-gray-100" />
                        <div className="flex items-center justify-between gap-4 mt-2">
                            <div>
                                <p className="text-lg font-medium text-[#14205B]">Importes</p>
                                <p className="text-sm text-gray-400">Puede invertir como máximo en 2 fondos distintos.</p>
                            </div>
                            <div>
                                <CustomButton
                                    type="button"
                                    variant="primary"
                                    sizes="sm"
                                    onClick={handleAddOperation}
                                    disabled={!canAddOperation}
                                >
                                    + Añadir Importe
                                </CustomButton>
                            </div>
                        </div>
                    </div>
                }

                {activeConfigs.map((config, index) => {
                    const DetailComponentTsx = config.detailComponent
                    return (
                        <DetailComponentTsx
                            key={fields[index]?.id ?? index}
                            control={control}
                            setValue={setValue}
                            index={index}
                            componentConfig={config.componentRules}
                            fondoOptions={listAvailableFunds}
                            bursatilOptions={listOptionsByProcess}
                            handleDeleteOperation={handleDeleteOperation}
                            calculateOperationAmount={calculateOperationAmount}
                            getValues={getValues}
                            usedRenovationTypes={usedRenovationTypes}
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
