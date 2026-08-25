import { formatArrayToOrderApprovalPayload } from "modules/order-registration/adapters/format-order-approval.adapter";
import { useBoardApprovalProv } from "../provider/BoardApprovalProvider";
import { useGerencyApprovalMutation } from "./Gerency/useGerencyApprovalMutation";
import { useTableApprovalMutation } from "./Table/useTableApprovalMutation";
import { TYPE_APPROVAL } from "../enum";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useMoldaMultipleManagement = (type: TYPE_APPROVAL) => {

  const { typeModal, items } = useBoardApprovalProv();
  const user = useAuthStore((state) => state.user);
  const { onTableOrderApproval } = useTableApprovalMutation();
  const { onGerencyOrderApproval } = useGerencyApprovalMutation();

  const onSubmit = () => {
    const action = typeModal === 'approve' ? 'AP' : 'RC';
    const formatData = formatArrayToOrderApprovalPayload(items, action, user);

    if (TYPE_APPROVAL.TABLE === type) {
      onTableOrderApproval(formatData);
      return;
    }

    onGerencyOrderApproval(formatData);
  };


  return {
    typeModal,
    items,
    onSubmit
  };
};
