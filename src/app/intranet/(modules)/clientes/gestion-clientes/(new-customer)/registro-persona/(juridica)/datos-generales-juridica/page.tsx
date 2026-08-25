import { GeneralDataJuridicalContainer } from 'modules/customer-registration/registration-card/juridical-person/modules/general-data-juridical/GeneralDataJuridicalContainer'
import React, { Suspense } from 'react'

const GeneralDataJuridicalPage = () => {
  return (
    <Suspense>
        <GeneralDataJuridicalContainer/>
    </Suspense>
  )
}

export default GeneralDataJuridicalPage