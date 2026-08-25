import { InvestmentDataJuridicalContainer } from 'modules/customer-registration/registration-card/juridical-person/modules/investment-data-juridical/InvestmentDataJuridicalContainer'
import { Suspense } from 'react'

const IvestmentDataPage = () => {
  return (
    <Suspense>
        <InvestmentDataJuridicalContainer/>
    </Suspense>
  )
}

export default IvestmentDataPage