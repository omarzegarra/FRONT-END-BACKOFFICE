import { useGetOriginFunds } from "modules/customer-registration/hooks/customer-registration/useGetOriginFunds";
import { useForm, useWatch } from "react-hook-form";
import {
  statementSourceFundsSchema,
  StatementSourceFundsSchema,
} from "./schema/statement-source-funds.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useStatementSourceFundsStore } from "./store/useStatementSourceFundsStore";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useInitialFormReset } from "../../hooks/useInitialFormReset";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";
import { useEffect, useState } from "react";
import { useRegisterSourceFunds } from "./hooks/useRegisterSourceFunds";
import { useGetFiles } from "./hooks/useGetFiles";
import { FilesKeySourceFunds, StatementSourceFunds } from "./enum";
import { IFileUrlDropzoneProps } from "./interface/file-url-dropzone.interface";
import { useDeleteFileSourceFunds } from "./hooks/useDeleteFileSourceFunds";
import { OriginFunds } from "@global/constants/enums";

export const useStatementSourceFunds = () => {
  const [labelButton, setLabelButton] = useState('Continuar');

  const initialValues = useStatementSourceFundsStore(
    (state) => state.initialValues
  );
  const isCompleted = useStatementSourceFundsStore(
    (state) => state.isCompleted
  );

  const setInitialValues = useStatementSourceFundsStore(
    (state) => state.setInitialValues
  );
  const companyCode = useCompanyStore((state) => state.company);

  const actionType = useActionCardStore((state) => state.actionCard);

  const formSourceOfFunds = useForm<StatementSourceFundsSchema>({
    mode: "onChange",
    resolver: yupResolver(statementSourceFundsSchema),
    context: {
      company: companyCode,
    },
    defaultValues: initialValues,
  });

  const {
    originFundsData,
    isFetchingOriginFunds,
    isFetchingRixProfile,
    isFetchingTypeOperation,
    rixProfileData,
    typeOperationData,
  } = useGetOriginFunds();

  const watchOriginFunds = useWatch({
    control: formSourceOfFunds.control,
    name: "originFunds",
  });
  const watchRegisterOtherCompany = useWatch({
    control: formSourceOfFunds.control,
    name: "registerOtherCompany",
  });
  const watchException = useWatch({
    control: formSourceOfFunds.control,
    name: "exception",
  });
  const watchTypeException = useWatch({
    control: formSourceOfFunds.control,
    name: "typeException",
  });

  const watchFilesDonation = useWatch({
    control: formSourceOfFunds.control,
    name: "donationFile",
  });
  const watchFilesSuccession = useWatch({
    control: formSourceOfFunds.control,
    name: "successionFile",
  });
  const watchFilesSaleProperty = useWatch({
    control: formSourceOfFunds.control,
    name: "salePropertyFile",
  });

  const { onRegisterSourceOfFunds } = useRegisterSourceFunds();
  const { mutateAsync } = useGetFiles();
  const { onDeleteAllFiles } = useDeleteFileSourceFunds();

  const handleFileSourceFunds = (
    name: FilesKeySourceFunds,
    files: IFileUrlDropzoneProps[]
  ) => {
    formSourceOfFunds.setValue(name, files, { shouldValidate: true });
  };

  const handleDeleteFileSourceFunds = async (
    value: string,
    values: string[]
  ) => {
    const fileKeyMap: Record<FilesKeySourceFunds, StatementSourceFunds> = {
      [FilesKeySourceFunds.donationFile]: StatementSourceFunds.donationFile,
      [FilesKeySourceFunds.successionFile]: StatementSourceFunds.successionFile,
      [FilesKeySourceFunds.salePropertyFile]:
        StatementSourceFunds.salePropertyFile,
    };

    const filesToDelete: {fileKey: FilesKeySourceFunds, originKey: OriginFunds}[] = [];
    if (value === "all" && values.length === 0) {
      filesToDelete.push(
        {fileKey: FilesKeySourceFunds.donationFile, originKey: OriginFunds.DONATION},
        {fileKey: FilesKeySourceFunds.successionFile, originKey: OriginFunds.SUCCESSION_ADVANCEMENT_OF_LEGITIMATE},
        {fileKey: FilesKeySourceFunds.salePropertyFile, originKey: OriginFunds.SALE_OF_MOVABLE_IMMOVABLE_PROPERTY}
      );
    }
    if (
      value === OriginFunds.DONATION &&
      !values.includes(OriginFunds.DONATION)
    ) {
      filesToDelete.push({fileKey: FilesKeySourceFunds.donationFile, originKey: OriginFunds.DONATION});
    }
    if (
      value === OriginFunds.SUCCESSION_ADVANCEMENT_OF_LEGITIMATE &&
      !values.includes(OriginFunds.SUCCESSION_ADVANCEMENT_OF_LEGITIMATE)
    ) {
      filesToDelete.push({fileKey: FilesKeySourceFunds.successionFile, originKey: OriginFunds.SUCCESSION_ADVANCEMENT_OF_LEGITIMATE});
    }
    if (
      value === OriginFunds.SALE_OF_MOVABLE_IMMOVABLE_PROPERTY &&
      !values.includes(OriginFunds.SALE_OF_MOVABLE_IMMOVABLE_PROPERTY)
    ) {
      filesToDelete.push({fileKey: FilesKeySourceFunds.salePropertyFile, originKey: OriginFunds.SALE_OF_MOVABLE_IMMOVABLE_PROPERTY});
    }
    if (filesToDelete.length > 0) {
      for (const {fileKey ,originKey} of filesToDelete) {
        const field = fileKeyMap[fileKey];
        await onDeleteAllFiles({
          typeFileSource: field,
          keyOrigin: originKey,
        });
        formSourceOfFunds.setValue(fileKey, [], { shouldValidate: true });
      }
    }
  };

  const onSubmit = async (data: StatementSourceFundsSchema) => {
    console.log({data})
    setInitialValues(data);
    await onRegisterSourceOfFunds({
      data,
    });
  };

  useInitialFormReset({
    initialValues,
    reset: formSourceOfFunds.reset,
    isCompleted,
  });

  useEffect(() => {
    if (watchRegisterOtherCompany === "1") {
      formSourceOfFunds.setValue("typeSignature", "V", { shouldValidate: true });
      formSourceOfFunds.setValue("exception", "0", { shouldValidate: true });
      formSourceOfFunds.setValue("typeException", "", { shouldValidate: true });
      formSourceOfFunds.setValue("otherException", "", {
        shouldValidate: true,
      });
      setLabelButton('Continuar')
    }else{
      setLabelButton('Guardar')
    }

    if (watchException === "1" && watchTypeException === "1") {
      formSourceOfFunds.setValue("typeSignature", "M", {
        shouldValidate: true,
      });
    }

    if (watchException === "0") {
      formSourceOfFunds.setValue("typeException", "", { shouldValidate: true });
      formSourceOfFunds.setValue("otherException", "", {
        shouldValidate: true,
      });
    }
    if (watchTypeException === "1") {
      formSourceOfFunds.setValue("otherException", "", {
        shouldValidate: true,
      });
    }
  }, [watchRegisterOtherCompany, watchException, watchTypeException]);

  useEffect(() => {
    mutateAsync(handleFileSourceFunds);
  }, []);

  return {
    control: formSourceOfFunds.control,
    labelButton,
    originFundsData,
    isFetchingOriginFunds,
    isPending: formSourceOfFunds.formState.isValid,
    handleSubmit: formSourceOfFunds.handleSubmit(onSubmit),
    watchOriginFunds,
    companyCode,
    isFetchingRixProfile,
    isFetchingTypeOperation,
    rixProfileData,
    typeOperationData,
    formSourceOfFunds,
    actionType,
    watchRegisterOtherCompany,
    watchException,
    watchTypeException,
    watchFilesDonation,
    watchFilesSuccession,
    watchFilesSaleProperty,
    initialValuesSourceFunds: initialValues,
    handleDeleteFileSourceFunds,
    isCompleted
  };
};
