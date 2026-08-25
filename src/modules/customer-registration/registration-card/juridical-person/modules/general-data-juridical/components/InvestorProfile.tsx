
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms"
import { IGetInvestorProfileQuestionsFormat } from "modules/customer-registration/interface/response-customer-registration"
import { WrapperChildSteps } from "modules/customer-registration/registration-card/juridical-person/components/WrapperChildSteps"
import { useFormContext } from "react-hook-form"
import { GeneralDataJuridical } from "../schemas/general-data-juridical.schema"

interface Props {
    questionOptionsData: IGetInvestorProfileQuestionsFormat[]
    isFetchingQuestionOptions: boolean
}

export const InvestorProfile = ({isFetchingQuestionOptions,questionOptionsData}: Props) => {
    const {control, formState: {errors}} = useFormContext<GeneralDataJuridical>()
  return (
    <WrapperChildSteps title="Perfil inversionista">
        <CustomSelectForms
            name='knowledgeAboutStockMarket'
            label={`${questionOptionsData[0]?.questionCode}.${questionOptionsData[0]?.questionDescription}`}
            options={questionOptionsData[0]?.answers}
            control={control}
            variant='secondary'
            containerClassName='flex flex-col justify-between'
            width='100%'
            isLoading={isFetchingQuestionOptions}
            errorMessage={errors.knowledgeAboutStockMarket?.message}
            errorMessageVariant="stacked"
            hasErrorMessage
        />

        <CustomSelectForms
            name='investorExperienceLevel'
            label={`${questionOptionsData[1]?.questionCode}.${questionOptionsData[1]?.questionDescription}`}
            options={questionOptionsData[1]?.answers}
            control={control}
            containerClassName='flex flex-col justify-between'
            variant='secondary'
            width='100%'
            errorMessage={errors.investorExperienceLevel?.message}
            errorMessageVariant="stacked"
            hasErrorMessage
            
            isLoading={isFetchingQuestionOptions}
        />

        <CustomSelectForms
            name='liquidityImportance'
            label={`${questionOptionsData[2]?.questionCode}.${questionOptionsData[2]?.questionDescription}`}
            options={questionOptionsData[2]?.answers}
            control={control}
            variant='secondary'
            containerClassName='flex flex-col justify-between'
            width='100%'
            errorMessage={errors.liquidityImportance?.message}
            errorMessageVariant="stacked"
            hasErrorMessage
            isLoading={isFetchingQuestionOptions}
        />

        <CustomSelectForms
            name='investmentPercentageOfNetWorth'
            label={`${questionOptionsData[3]?.questionCode}.${questionOptionsData[3]?.questionDescription}`}
            options={questionOptionsData[3]?.answers}
            control={control}
            variant='secondary'
            containerClassName='flex flex-col justify-between'
            width='100%'
            errorMessage={errors.investmentPercentageOfNetWorth?.message}
            errorMessageVariant="stacked"
            hasErrorMessage
            isLoading={isFetchingQuestionOptions}
        />

        <CustomSelectForms
            name='riskTolerance'
            label={`${questionOptionsData[4]?.questionCode}.${questionOptionsData[4]?.questionDescription}`}
            options={questionOptionsData[4]?.answers}
            control={control}
            variant='secondary'
            width='100%'
            isLoading={isFetchingQuestionOptions}
            containerClassName='flex flex-col justify-between'
            errorMessage={errors.riskTolerance?.message}
            errorMessageVariant="stacked"
            hasErrorMessage
        />
        <CustomSelectForms
            name='investmentHorizon'
            label={`${questionOptionsData[5]?.questionCode}.${questionOptionsData[5]?.questionDescription}`}
            options={questionOptionsData[5]?.answers}
            control={control}
            variant='secondary'
            width='100%'
            isLoading={isFetchingQuestionOptions}
            containerClassName='flex flex-col justify-between'
            errorMessage={errors.investmentHorizon?.message}
            errorMessageVariant="stacked"
            hasErrorMessage
        />
    </WrapperChildSteps>
  )
}
