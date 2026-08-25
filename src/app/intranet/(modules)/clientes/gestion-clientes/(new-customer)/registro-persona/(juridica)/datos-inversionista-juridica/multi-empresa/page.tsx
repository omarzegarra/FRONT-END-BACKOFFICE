import { MultiCompanyContainer } from "modules/customer-registration/registration-card/juridical-person/modules/multi-company/MultiCompanyContainer"
import { Suspense } from "react"

const page = () => {
  return (
    <Suspense>
        <MultiCompanyContainer/>
    </Suspense>
  )
}

export default page