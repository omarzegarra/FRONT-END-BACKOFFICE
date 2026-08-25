import { useQuery } from "@tanstack/react-query";
import {
  selectCatalogAdapter,
  selectCatalogFormatData,
} from "modules/customer-registration/adapter/customer-registration.adapter";
import {
  getCountries,
  getDepartments,
  getDistricts,
  getHomeLocation,
  getProvinces,
} from "modules/customer-registration/services/customer-registration.service";
import { useEffect, useRef, useState } from "react";
import { UseFormSetValue } from "react-hook-form";

interface ILocationData {
  countryId?: string,
  departmentId?: string,
  provinceId?: string,
  districtId?: string,
  setValue?: UseFormSetValue<any>,
  isActiveHome?: boolean;
}

export const useLocationData = ({
  isActiveHome = false,
  countryId,
  departmentId,
  provinceId,
  districtId,
  setValue,
}: Partial<ILocationData>) => {
  const [initialCountry, setInitialCountry] = useState(countryId);
  const [initialDepartment, setInitialDepartment] = useState(departmentId);
  const [initialProvince, setInitialProvince] = useState(provinceId);
  const [initialDistrict, setInitialDistrict] = useState(districtId);

  const isUpdatingAll = useRef(false);

  const { data: countriesData = [], isFetching: isFetchingCountriesData } =
    useQuery({
      queryKey: ["countries"],
      queryFn: async () => {
        const data = await getCountries();
        const formatData = selectCatalogFormatData(data.data);
        return selectCatalogAdapter(formatData);
      },
    });

  const { data: homeLocationData = [], isFetching: isFetchingHomeLocation } =
    useQuery({
      queryKey: ["home-location"],
      queryFn: async () => {
        const data = await getHomeLocation();
        const formatData = selectCatalogFormatData(data.data);
        return selectCatalogAdapter(formatData);
      },
      enabled: isActiveHome,
    });

  const { data: departmentsData = [], isFetching: isFetchingDepartments } =
    useQuery({
      queryKey: ["departments"],
      queryFn: async () => {
        const data = await getDepartments();
        const formatData = selectCatalogFormatData(data.data);
        return selectCatalogAdapter(formatData);
      },
      enabled: countryId === "PE",
    });

  const { data: provincesData = [], isFetching: isFetchingProvinces } =
    useQuery({
      queryKey: ["provinces", { departmentId }],
      queryFn: async () => {
        const data = await getProvinces(departmentId);
        const formatData = selectCatalogFormatData(data.data);
        return selectCatalogAdapter(formatData);
      },
      enabled: !!departmentId,
    });

  const { data: districtData = [], isFetching: isFetchingDistrict } = useQuery({
    queryKey: ["districts", { provinceId }],
    queryFn: async () => {
      const data = await getDistricts(provinceId);
      const formatData = selectCatalogFormatData(data.data);
      return selectCatalogAdapter(formatData);
    },
    enabled: !!provinceId,
  });

  useEffect(() => {
    if(!isUpdatingAll.current && initialCountry !== countryId  && setValue) {
      setValue("department", "", { shouldValidate: true });
      setValue("province", "", { shouldValidate: true });
      setValue("district", "", { shouldValidate: true });

    }
  }, [countryId])
  

  useEffect(() => {
    if (!isUpdatingAll.current && initialDepartment !== departmentId && setValue) {
      setInitialDepartment(departmentId);
      setValue("province", "", { shouldValidate: true });
      setValue("district", "", { shouldValidate: true });
    };
  }, [departmentId]);

  useEffect(() => {
    if (!isUpdatingAll.current && initialProvince !== provinceId && setValue) {
      setInitialProvince(provinceId);
      setValue("district", "", { shouldValidate: true });
    }
  }, [provinceId]);

  useEffect(() => {
    if (!isUpdatingAll.current && initialDistrict !== districtId && setValue) {
      setInitialDistrict(districtId);
    }
  }, [districtId]);


  const setInitialUbigeoValues = (
    department: string,
    province: string,
    district: string,
    country: string = "PE",
  ) => {
    isUpdatingAll.current = true;
    setInitialCountry(country);
    setInitialDepartment(department);
    setInitialProvince(province);
    setInitialDistrict(district);
    isUpdatingAll.current = false;
  };

  return {
    departmentsData,
    isFetchingDepartments,
    provincesData,
    isFetchingProvinces,
    districtData,
    isFetchingDistrict,
    countriesData,
    isFetchingCountriesData,
    homeLocationData,
    isFetchingHomeLocation,
    setInitialUbigeoValues
  };
};
