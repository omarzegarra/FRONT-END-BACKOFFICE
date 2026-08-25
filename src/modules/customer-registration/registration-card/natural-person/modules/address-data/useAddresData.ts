import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import {
  addresDataSchema,
  AddresDataSchema,
} from "./schema/addres-data.schema";
import { useAddressDataStore } from "./store/useAddressStore";
import { useLocationData } from "modules/customer-registration/hooks/customer-registration/useLocationData";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { useGeneralDataPersonStore } from "../holder-data/store/useGeneralDataPersonStore";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";

export const useAddresData = () => {
  const initialValues = useAddressDataStore((state) => state.initialValues);
  const setInitialValues = useAddressDataStore(
    (state) => state.setInitialValues
  );
  const setIsCompleted = useAddressDataStore((state) => state.setIsCompleted);
  const customer = useGeneralDataPersonStore((state) => state.initialValues);
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { nextStep } = useSteps();

  const {
    control,
    formState: { isValid, errors },
    handleSubmit,
    watch,
    setValue,
  } = useForm<AddresDataSchema>({
    mode: "all",
    defaultValues: initialValues,
    resolver: yupResolver(addresDataSchema),
  });

  const watchDepartment = watch("department");
  const watchProvince = watch("province");

  const { countriesData, departmentsData, districtData, provincesData } =
    useLocationData({
      departmentId: watchDepartment,
      provinceId: watchProvince,
    });

  const initialDepartment = useRef(watchDepartment);
  const initialProvince = useRef(watchProvince);

  useEffect(() => {
    if (!watchDepartment || watchDepartment === initialDepartment.current)
      return;

    setValue("district", "");
    setValue("province", "");
  }, [watchDepartment, setValue]);

  useEffect(() => {
    if (!watchProvince || watchProvince === initialProvince.current) return;

    setValue("district", "");
  }, [watchProvince, setValue]);

  const { mutateAsync } = useMutation({
    mutationKey: ["address-data"],
    mutationFn: async (data: AddresDataSchema) => {
      setLoader(true);
      // const body = formatAddressDataAdapter({
      //   customer,
      //   data,
      //   customerCode,
      // });
      // setInitialValues(data);
      // return await registerHomeAddress(body);
    },
    onSuccess: () => {
      setIsCompleted(true);
      nextStep();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSubmit = (data: AddresDataSchema) => {
    console.log(data);
    mutateAsync(data);
  };

  return {
    control,
    dataCountries: countriesData,
    dataDepartments: departmentsData,
    dataProvinces: provincesData,
    dataDistricts: districtData,
    isValid,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    watchDepartment,
    watchProvince,
  };
};
