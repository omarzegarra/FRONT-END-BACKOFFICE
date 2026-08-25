"use client";

import { BoardApprovalProvider } from "../provider/BoardApprovalProvider";
import { BoardApproval } from "../ui/BoardApproval";

export const BoardApprovalLayout = () => {
  return (
    <BoardApprovalProvider>
      <BoardApproval/>
    </BoardApprovalProvider>
  )
}
