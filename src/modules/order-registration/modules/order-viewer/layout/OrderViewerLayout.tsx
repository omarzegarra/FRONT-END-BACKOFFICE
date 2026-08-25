"use client";

import { OrderViewerProvider } from "../provider/OrderViewerProvide";
import { OrderViewer } from "../ui/OrderViewer";

export const OrderViewerLayout = () => {
  return (
    <OrderViewerProvider>
      <OrderViewer />
    </OrderViewerProvider>
  );
};
