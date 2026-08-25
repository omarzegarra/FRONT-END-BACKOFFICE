import ClientTypeContainer from "modules/customer-registration/registration-card/client-type/ClientTypeContainer"
import { Suspense } from "react"

const page = () => {
  return (
    <Suspense>
        <ClientTypeContainer/>
    </Suspense>
  )
}

export default page