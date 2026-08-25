import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { DEFAULT_VALUES_REGISTER_ACTIVE_TYPE } from "../../const/mocks.const";
import { yupResolver } from "@hookform/resolvers/yup";
import { ActiveTypeSchema, activeTypeSchema, } from "../../schemas/active-type.schema";
import { ITypePatrimonies } from "../../interface/type-patrimonies.interface";
import { useGetProductListPatrimony } from "modules/asset-management/hooks/useGetProductListPatrimony";
import { useGetTypePatrimonyById } from "../../hooks/useGetTypePatrimonyById";
import { formatProductAsset } from "modules/asset-management/adapter/format-product-asset.adapter";
import { useRegisterPatrimony } from "../../hooks/useRegisterPatrimony";

export const useModalRegisterActiveType = (
  onClose: VoidFunction,
  data?: ITypePatrimonies
) => {
  const {
    control,
    formState: { isValid },
    handleSubmit,
    reset,
    watch,
  } = useForm<ActiveTypeSchema>({
    defaultValues: DEFAULT_VALUES_REGISTER_ACTIVE_TYPE,
    resolver: yupResolver(activeTypeSchema),
  });

  const watchAssetCode = watch("assetCode");

  const isFirstRef = useRef(true);

  const { isFetchingProductList, productList } = useGetProductListPatrimony();
  const { data: dataById, isFetching: isFetchinDataById } =
    useGetTypePatrimonyById(data?.code || "");
  const { onRegisterPatrimony, onUpdatePatrimony } = useRegisterPatrimony();

  useEffect(() => {
    if (dataById && productList.length > 0) {
      const assetCode = `${dataById.code} - ${dataById.patrimonyName}`;
      const findCode = productList.find((item) => item.label === assetCode);

      reset({
        assetCode: findCode.value,
        assetName: findCode.label,
        description: dataById.patrimonyDescription,
        depreciationPercentage: dataById.percentageDepreciate,
      });
    }

  }, [dataById, productList]);

  useEffect(() => {
    if (isFirstRef.current) {
      isFirstRef.current = false;
      return;
    }

    if (watchAssetCode && productList.length > 0) {
      const assetCode = formatProductAsset(watchAssetCode);

      reset((prev) => ({
        ...prev,
        assetName: assetCode.productName,
      }));
    }
  }, [watchAssetCode]);

  const onSubmit = async (dataFrom: ActiveTypeSchema) => {
    if (!data) {
      await onRegisterPatrimony(dataFrom).then(() => {
        onClose();
      });
    } else {
      await onUpdatePatrimony(dataFrom).then(() => {
        onClose();
      });
    }
  };

  return {
    control,
    isValid,
    handleSubmit: handleSubmit(onSubmit),
    watchAssetCode,
    isFetchingProductList,
    productList,
    isFetchinDataById,
    isEdited: dataById && productList.length > 0
  };
};
