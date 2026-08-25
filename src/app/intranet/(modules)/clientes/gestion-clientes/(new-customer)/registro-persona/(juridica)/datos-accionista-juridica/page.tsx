import { ShareholderDataContainer } from 'modules/customer-registration/registration-card/juridical-person/modules/shareholder-data/ShareholderDataContainer'
import React, { Suspense } from 'react'

const ShareholdersJuridicalPage = () => {
  return (
    <Suspense>
        <ShareholderDataContainer />
    </Suspense>
  )
}

export default ShareholdersJuridicalPage