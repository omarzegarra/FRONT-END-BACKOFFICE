'use client'

import { FormProvider } from "react-hook-form"
import { IdentificationOwner } from "./components/IdentificationOwner"
import { EconomicActivity } from "./components/EconomicActivity"
import { RiskProfile } from "./components/RiskProfile"
import { ContactData } from "./components/ContactData"
import { ButtonActions } from "modules/customer-registration/shared/ButtonActions"
import { useGeneralDataJuridical } from "./hooks/useGeneralDataJuridical"
import { CompanyType } from "@global/constants/enums"
import { InvestorProfile } from "./components/InvestorProfile"
import { ButtonFlowBack } from "modules/customer-registration/components/ButtonFlowBack"

export const GeneralDataJuridicalContainer = () => {
    const {
        form,
        handleSubmit,
        accountsData,
        countriesData,
        departmentsData,
        districtData,
        provincesData,
        isDisabledFields,
        isPendingDataSunatByRuc,
        companyPurposes,
        contributingStates,
        taxSituations,
        taxpayersStates,
        rixProfileData,
        company,
        typeProduct,
        dataInvestoProfile,
        isFetchingInvestorProfile,
        documentTypesJuridical
    } = useGeneralDataJuridical()

  return (
    <main className="w-full">
        <FormProvider {...form}>
            <form className="w-full space-y-8" onSubmit={handleSubmit}>
                    
                <section className="w-full space-y-4 bg-white border-[#D1DDF1] rounded-xl p-8">
                    
                    <ButtonFlowBack />

                    <h1 className="text-3xl font-medium pt-6">
                        Datos Titular
                    </h1>

                    <IdentificationOwner 
                        accountsData={accountsData} 
                        countries={countriesData} 
                        departments={departmentsData}
                        districts={districtData}
                        provinces={provincesData}
                        documentTypesJuridical={documentTypesJuridical}
                        isDisabledFields={isDisabledFields}
                        isPendingDataSunatByRuc={isPendingDataSunatByRuc}
                        company={company}
                    />
                    <EconomicActivity 
                        countries={countriesData} 
                        socialPurpose={companyPurposes}
                        contributingStates={contributingStates}
                        taxSituations={taxSituations}
                        taxpayersStates={taxpayersStates}
                    />

                    {company === CompanyType.SAB && (
                        <RiskProfile rixProfileData={rixProfileData} />
                    )}

                    {(company === CompanyType.SAF && (typeProduct === "2" || typeProduct === "3")) && (
                        <InvestorProfile 
                            isFetchingQuestionOptions={isFetchingInvestorProfile}
                            questionOptionsData={dataInvestoProfile}/>
                    )}
                    <ContactData/>
                </section>

                <ButtonActions />
            </form>
        </FormProvider>
    </main>
  )
}
