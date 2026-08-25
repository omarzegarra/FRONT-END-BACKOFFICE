import { ExpensePanelContainer } from "modules/monthly-payments/modules/expense-panel/ExpensePanelContainer";
import { Suspense } from "react";

const ExpensePanelPage = () => {
  return (
    <Suspense>
      <ExpensePanelContainer />
    </Suspense>
  );
};

export default ExpensePanelPage;
