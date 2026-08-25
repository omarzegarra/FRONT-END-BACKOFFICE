import { useForm } from "react-hook-form";
import {
  BoardApprovalFormValues,
  boardApprovalSchema,
} from "../modules/table-approval/schema/board-approval.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useGetOrderStatus } from "./useGetOrderStatus";


export const useFilterApproval = () => {
  const {
    control,
    formState: { isValid },
    handleSubmit,
    reset
  } = useForm<BoardApprovalFormValues>({
    defaultValues: {
      status: "",
    },
    mode: "onChange",
    resolver: yupResolver(boardApprovalSchema),
  });

  const { orderStatusList, isFetchingOrderStatus } = useGetOrderStatus();

  return {
    control,
    isValid,
    handleSubmit,
    orderStatusList,
    isFetchingOrderStatus,
    reset
  };
};
