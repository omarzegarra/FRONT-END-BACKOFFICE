import { DECISION_MODALS } from "modules/public-funds/const";
import { useSearchParams, useRouter } from "next/navigation";

export const DecisionModalsManager = ({ fundExpConfig }) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const modalType = searchParams.get("catalogDecisionId");
  const fundDecisionId = searchParams.get("fundDecisionId");

  const ModalComponent = modalType
    ? DECISION_MODALS[modalType as keyof typeof DECISION_MODALS]
    : null;

  if (!ModalComponent || !fundDecisionId) {
    return null
  };

  return (
    <ModalComponent
      isOpen={true}
      onClose={() => router.replace("?")}
      fundExpConfig={fundExpConfig}
      fundDecisionId={Number(fundDecisionId)}
    />
  );
};