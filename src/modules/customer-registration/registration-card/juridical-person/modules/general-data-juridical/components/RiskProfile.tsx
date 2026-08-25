import { ISelectOptionGlobal } from "@global/interface/select.interface"
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms"
import { WrapperChildSteps } from "modules/customer-registration/registration-card/juridical-person/components/WrapperChildSteps"
import { useFormContext } from "react-hook-form"
import { GeneralDataJuridical } from "../schemas/general-data-juridical.schema"

interface Props {
  rixProfileData: ISelectOptionGlobal[]
}

export const RiskProfile = ({rixProfileData}: Props) => {
  const {control, formState: {errors}} = useFormContext<GeneralDataJuridical>()
  
    return (
      <WrapperChildSteps title="Perfil de riesgo">
        <CustomSelectForms
            name='riskLevel'
            label="¿Cuál es su nivel de riesgo?"
            variant="secondary"
            control={control}
            options={rixProfileData}
            width='100%'
            errorMessage={errors.riskLevel?.message}
            errorMessageVariant="stacked"
            hasErrorMessage
        />
      </WrapperChildSteps>
  )
}
