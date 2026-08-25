import { useForm } from "react-hook-form";
import {
  identificationDataSchema,
  IIdentificationData,
} from "./schema/identification-data.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useIdentificationPatrimonyStore } from "./store/useIdentificationPatrimonyStore";
import { useDocumentTypes } from "modules/customer-registration/hooks/customer-registration/useDocumentTypes";
import { useLocationData } from "modules/customer-registration/hooks/customer-registration/useLocationData";
import { useUpdateEffect } from "@global/hooks/useUpdateEffect";
import { useGetDataByDocument } from "modules/customer-registration/hooks/customer-registration/useGetDataByDocument";

export const useIdentificationData = () => {
  const initialValues = useIdentificationPatrimonyStore(
    (state) => state.initialValues
  );
  const setIsCompleted = useIdentificationPatrimonyStore(
    (state) => state.setIsCompleted
  );
  const setInitialValues = useIdentificationPatrimonyStore(
    (state) => state.setInitialValues
  );

  const { dataDocumentTypes: dataDocuments, isFetchingDocumentTypes } = useDocumentTypes();

  const {
    countriesData,
    departmentsData,
    districtData,
    provincesData,
    isFetchingCountriesData,
  } = useLocationData({
  });

  const formIdenPatrimony = useForm<IIdentificationData>({
    mode: "onChange",
    resolver: yupResolver(identificationDataSchema),
    defaultValues: initialValues,
  });

  // const { getReniecData } = useGetDataByDocument();

  const onSubmit = (data: IIdentificationData) => {
    console.log(data);
    setIsCompleted(true);
    setInitialValues(data);
  };

  // useUpdateEffect(() => {
  //   getReniecData({
  //     docType: formIdenPatrimony.getValues("typeDocument"),
  //     docNumber: formIdenPatrimony.getValues("documentNumber"),
  //     fieldMapping: { socialReason: 'givenNames' }
  //   })
  // }, [])

  return {
    formIdenPatrimony,
    handleSubmit: formIdenPatrimony.handleSubmit(onSubmit),
    control: formIdenPatrimony.control,
    errors: formIdenPatrimony.formState.errors,
    isValid: formIdenPatrimony.formState.isValid,
    dataDocuments,
    countriesData,
    isFetchingDocumentTypes,
    isFetchingCountriesData
  };
};
