import { useBoardApprovalProv } from "../provider/BoardApprovalProvider";
import { TYPE_APPROVAL } from "../enum";
import { formatToOrderApprovalPayload } from "modules/order-registration/adapters/format-order-approval.adapter";
import { useGerencyApprovalMutation } from "./Gerency/useGerencyApprovalMutation";
import { useTableApprovalMutation } from "./Table/useTableApprovalMutation";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useModalIndividualManagement = (type: TYPE_APPROVAL) => {
  const { typeModal, item } = useBoardApprovalProv();
  const { onTableOrderApproval } = useTableApprovalMutation();
  const { onGerencyOrderApproval } = useGerencyApprovalMutation();
  const user = useAuthStore((state) => state.user);

  const onSubmit = () => {
    const action = typeModal === 'approve' ? 'AP' : 'RC';
    const formatData = formatToOrderApprovalPayload({
      ...item,
      action,
      user,
    });;

    if (TYPE_APPROVAL.TABLE === type) {
      onTableOrderApproval(formatData);
      return;
    }

    onGerencyOrderApproval(formatData);
  };

  return {
    typeModal,
    onSubmit
  };
};
