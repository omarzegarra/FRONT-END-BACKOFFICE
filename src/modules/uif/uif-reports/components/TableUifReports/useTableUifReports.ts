import { useState } from "react";

export const useTableUifReports = () => {
	const [openProfile, setOpenProfile] = useState(false);

	const handleToggleProfile = () => {
		setOpenProfile((prev) => !prev);
	};

	return {
		openProfile,
		handleToggleProfile,
	};
};
