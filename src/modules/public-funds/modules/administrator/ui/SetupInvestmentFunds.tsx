import { SETUP_TAB } from "../const/SetupFundConst";
import { useSetupFundContext } from "../provider/SetupFundProvider";
import { ModalAgentsConfigForm } from "./components/ModalAgentsConfigForm/ModalAgentsConfigForm";
import { ModalCommConfigForm } from "./components/ModalCommissConfigForm/ModalCommConfigForm";
import { ModalGenConfigForm } from "./components/ModalGenConfigForm/ModalGenConfigForm";
import { SetupCommissionsTable } from "./components/SetupCommissionsConfig/SetupCommissionTable";
import SetupFundHeader from "./components/SetupFundHeader/SetupFundHeader";
import { SetupGenConfigTable } from "./components/SetupGeneralConfig/SetupGenConfigTable";
import { SetupOtherConfigTable } from "./components/SetupOtherConfigs/SetupOtherConfigTable";

export const SetupInvestmentFunds = () => {
  const { setupTabValue, modalGenConfigForm, modalCommConfigForm , modalAgentsConfigForm} = useSetupFundContext();

  return (
    <>
      {
        modalGenConfigForm.open && (
          <ModalGenConfigForm
            isOpen={modalGenConfigForm.open}
            onClose={modalGenConfigForm.closeModal}
          />
        )
      }

      {
        modalCommConfigForm.open && (
          <ModalCommConfigForm
            isOpen={modalCommConfigForm.open}
            onClose={modalCommConfigForm.closeModal}
          />
        )
      }

      {
        modalAgentsConfigForm.open && (
          <ModalAgentsConfigForm
            isOpen={modalAgentsConfigForm.open}
            onClose={modalAgentsConfigForm.closeModal}
          />
        )
      }
      
      <SetupFundHeader />

      <div hidden={setupTabValue !== SETUP_TAB.GENERAL_CONFIG.ID}>
        <SetupGenConfigTable />
      </div>

      <div hidden={setupTabValue !== SETUP_TAB.COMMISSIONS.ID}>
        <SetupCommissionsTable />
      </div>

      <div hidden={setupTabValue !== SETUP_TAB.OTHER_CONFIGS.ID}>
        <SetupOtherConfigTable />
      </div>

    </>
  );
}