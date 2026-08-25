'use client';

import { useEffect, useRef } from 'react';
import { useWatch, useFormContext } from 'react-hook-form';
import { useLocationData } from './useLocationData';

interface UseLocationFieldProps {
	fieldPrefix: string;
	countryFieldName?: string;
	departmentFieldName?: string;
	provinceFieldName?: string;
	districtFieldName?: string;
	isLoading?: boolean;
}

export const useLocationArrayFields = ({
	fieldPrefix,
	countryFieldName = 'birthPlace',
	departmentFieldName = 'department',
	provinceFieldName = 'province',
	districtFieldName = 'district',
	isLoading
}: UseLocationFieldProps) => {
	const { setValue } = useFormContext();

	const watchCountry = useWatch({ name: `${fieldPrefix}.${countryFieldName}` });
	const watchDepartment = useWatch({ name: `${fieldPrefix}.${departmentFieldName}` });
	const watchProvince = useWatch({ name: `${fieldPrefix}.${provinceFieldName}` });

	const initialCountry = useRef(watchCountry);
	const initialDepartment = useRef(watchDepartment);
	const initialProvince = useRef(watchProvince);

	const { countriesData, departmentsData, districtData, provincesData } = useLocationData({
		departmentId: watchDepartment,
		provinceId: watchProvince,
		countryId: watchCountry,
	});

	useEffect(() => {
		if (isLoading) return;
		if (watchCountry === initialCountry.current) return;

		setValue(`${fieldPrefix}.${departmentFieldName}`, '');
		setValue(`${fieldPrefix}.${provinceFieldName}`, '');
		setValue(`${fieldPrefix}.${districtFieldName}`, '');

		initialCountry.current = watchCountry;
		initialDepartment.current = '';
		initialProvince.current = '';
	}, [watchCountry]);

	useEffect(() => {
		if (isLoading) return;
		if (watchDepartment === initialDepartment.current) return;

		setValue(`${fieldPrefix}.${districtFieldName}`, '');
		setValue(`${fieldPrefix}.${provinceFieldName}`, '');
	}, [watchDepartment]);

	useEffect(() => {
		if (isLoading) return;
		if (watchProvince === initialProvince.current) return;
		setValue(`${fieldPrefix}.${districtFieldName}`, '');
	}, [watchProvince]);

	return {
		countriesData,
		departmentsData,
		districtData,
		provincesData,
		watchCountry,
		watchDepartment,
		watchProvince,
		initialDepartment,
		initialProvince,
		initialCountry
	};
};