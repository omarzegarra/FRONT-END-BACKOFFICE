import { useState } from "react";

export const useTableCustomerProfilingRows = () => {
	const [openEditRegimen, setOpenEditRegimen] = useState(false);
	const [openReasons, setOpenReasons] = useState(false);
	const [openDetails, setOpenDetails] = useState(false);

	const handleToggleEditRegimen = () => {
		setOpenEditRegimen((prev) => !prev);
	};

	const handleToggleReasons = () => {
		setOpenReasons((prev) => !prev);
	};

	const handleToggleDetails = () => {
		setOpenDetails((prev) => !prev);
	};

	return {
		openReasons,
		openDetails,
		openEditRegimen,
		handleToggleReasons,
		handleToggleDetails,
		handleToggleEditRegimen,
	};

};
