import { CheckWhiteIcon } from "./CheckWhiteIcon"
import { DocumentTextIcon } from "./DocumentTextIcon"

export const FileApproveIcon = () => {
  return (
    <div className="relative">
      <CheckWhiteIcon className="absolute -top-2 -right-2 text-base" />
      <DocumentTextIcon />
    </div>
  )
}
