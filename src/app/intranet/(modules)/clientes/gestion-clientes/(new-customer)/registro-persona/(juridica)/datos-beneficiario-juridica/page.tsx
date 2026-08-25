import { BeneficiaryDataJuridicalContainer } from 'modules/customer-registration/registration-card/juridical-person/modules/beneficiary-data-juridical/BeneficiaryDataJuridicalContainer'
import React, { Suspense } from 'react'

const page = () => {
  return (
    <Suspense>
        <BeneficiaryDataJuridicalContainer />
    </Suspense>
  )
}

export default page