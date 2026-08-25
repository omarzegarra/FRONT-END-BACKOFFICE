import { ApprovalManagementContainer } from 'modules/customer-registration/modules/approval-management/ApprovalManagementContainer'
import React, { Suspense } from 'react'

const ApprovalManagementPage = () => {
  return (
    <Suspense>
      <ApprovalManagementContainer/>
    </Suspense>
  )
}

export default ApprovalManagementPage
