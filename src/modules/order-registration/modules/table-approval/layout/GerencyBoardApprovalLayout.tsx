'use client';

import { BoardApprovalProvider } from '../provider/BoardApprovalProvider';
import { GerencyBoardApproval } from '../ui/GerencyBoardApproval';

export const GerencyBoardApprovalLayout = () => {
	return (
		<BoardApprovalProvider>
			<GerencyBoardApproval />
		</BoardApprovalProvider>
	);
};
