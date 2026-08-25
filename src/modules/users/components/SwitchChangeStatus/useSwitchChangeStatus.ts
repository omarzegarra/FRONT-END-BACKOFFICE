import { useMutation } from "@tanstack/react-query";
import { disabledStatusUser, enableStatusUser } from "modules/users/services/users.service";
import { useState } from "react";

export const useSwitchChangeStatus = () => {

  const [userId, setUserId] = useState<number>();

  const { mutateAsync:onDisabledStatus, isPending:isPendingDisabled, isSuccess:isSuccessDisabled } = useMutation({
    mutationKey: ["desabled-user", { userId }],
    mutationFn: async () => {
      return disabledStatusUser(userId);
    }
  });

  const { mutateAsync:onEnableStatus, isPending:isPendingEnable } = useMutation({
    mutationKey: ["enable-user", { userId }],
    mutationFn: async () => {
      return enableStatusUser(userId);
    }
  })

  return {
    setUserId,
    onDisabledStatus,
    isPendingDisabled,
    isSuccessDisabled,
    onEnableStatus,
    isPendingEnable
  }
}
