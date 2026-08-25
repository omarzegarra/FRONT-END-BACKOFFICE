import { LabelStatus } from "modules/public-funds/atoms/LabelStatus"
import { CLIENT_EXPIRATION_BG_STYLES, CLIENT_EXPIRATION_TEXT_STYLES, FORMS_COMPONENTS, STATES_CLIENT_DECISION } from "../../../const"
import { IClientFundExpirationResponse } from "../../../interfaces/client-fundexp.interface"
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput"
import { getStatusTextById } from "modules/public-funds/utils"
import { useDecisionManagement } from "./useDecisionManagement"
import { formatToSelectOptionDecisions, formatToSelectOptionForms } from "../../../adapter/client-fundexp.adapter"

interface DecisionManagementPanelProps {
    client: IClientFundExpirationResponse
    viewMode: boolean
}

export const DecisionManagementPanel = ({ client, viewMode }: DecisionManagementPanelProps) => {

    const { 
        control,
        isFetchingFundForms, 
        listFundForms,
        isFetchingListDecisionFundExp, 
        listDecisionFundExp,
        watchForm, 
        handleOnSelectDecision, 
        handleOnSelectForm } = useDecisionManagement()

    const CustomPanel = FORMS_COMPONENTS[watchForm]?.mainComponent
    const formMainDescription = FORMS_COMPONENTS[watchForm]?.mainDescription
    /* pasa por props */
    const detailComponents = FORMS_COMPONENTS[watchForm]?.detailComponents
    const showAddAmount = FORMS_COMPONENTS[watchForm]?.showAddAmount

    return (
        <div className="bg-white rounded-[10px] p-6 space-y-5">

            <div className="flex items-start justify-between">
                <div>
                    <p className="text-lg font-semibold text-[#14205B]">Gestión de Decisión</p>
                    <p className="text-sm text-gray-400">Define la decisión y forma de operación</p>
                </div>
                <LabelStatus
                    title={getStatusTextById(client?.status)}
                    codeStatus={client?.status}
                    bgStyles={CLIENT_EXPIRATION_BG_STYLES}
                    textStyles={CLIENT_EXPIRATION_TEXT_STYLES}
                    width={160}
                />
            </div>

            <div className="grid grid-cols-2 gap-5">

                <CustomSearchInput
                    control={control}
                    name='decision'
                    label='Decisión'
                    width='100%'
                    options={formatToSelectOptionDecisions(listDecisionFundExp)}
                    loading={isFetchingListDecisionFundExp}
                    onOptionSelect={handleOnSelectDecision}
                    classNameContainer={ viewMode ? "[&_.MuiInputBase-root]:bg-[#F3F4F6]" : "[&_.MuiInputBase-root]:bg-[#FFFFFF]"}
                    disabled={viewMode}
                />

                <CustomSearchInput
                    control={control}
                    name='form'
                    label='Forma'
                    width='100%'
                    options={formatToSelectOptionForms(listFundForms)}
                    onOptionSelect={handleOnSelectForm}
                    loading={isFetchingFundForms}
                    classNameContainer={ viewMode ? "[&_.MuiInputBase-root]:bg-[#F3F4F6]" : "[&_.MuiInputBase-root]:bg-[#FFFFFF]"}
                    disabled={viewMode}
                />

            </div>

            {!!watchForm &&
                <div>
                    <p className="text-xs text-gray-400">Objetivo</p>
                    <p className="font-medium text-[#14205B]">{formMainDescription}</p>
                </div>
            }

            {CustomPanel && 
                <CustomPanel 
                    key={watchForm} 
                    componentsConfig={detailComponents} 
                    showAddAmount={showAddAmount}
                    viewMode = {viewMode} 
                />
            }

        </div>
    )
}
