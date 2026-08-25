"use client";

import { RegisterOrdersProvider } from "../provider/RegisterOrdersProvider";
import { RegisterOrders } from "../ui/RegisterOrders";

export const RegisterOrdersLayout = () => {
  return (
    <RegisterOrdersProvider>
      <RegisterOrders/>
    </RegisterOrdersProvider>
  )
}
