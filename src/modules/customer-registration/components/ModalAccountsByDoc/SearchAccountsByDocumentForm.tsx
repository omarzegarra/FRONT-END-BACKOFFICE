import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { useDocumentTypes } from "modules/customer-registration/hooks/customer-registration/useDocumentTypes";
import { SearchAccountsByDocForm, searchAccountsByDocSchema } from "modules/customer-registration/registration-card/natural-person/modules/search-accounts-by-doc/schema/SearchAccountsByDocForm";

type Props = {
  onSearch: (data: SearchAccountsByDocForm) => void;
  isLoading?: boolean;
};

export const SearchAccountsByDocumentForm = ({
  onSearch,
  isLoading = false,
}: Props) => {
  const {
    control,
    handleSubmit,
    watch,
    formState: { isValid },
  } = useForm<SearchAccountsByDocForm>({
    defaultValues: {
      documentType: "",
      documentNumber: "",
    },
    resolver: yupResolver(searchAccountsByDocSchema),
    mode: "onChange", // 👈 CLAVE
  });

  const { dataDocumentTypes } = useDocumentTypes();

  const onSubmit = (data: SearchAccountsByDocForm) => {
    onSearch(data);
  };

  return (
    <div className="bg-white rounded-[10px] w-full">
      <form
        className="px-[15px] py-4 lg:px-[26px]"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="grid grid-cols-2 gap-x-[10px] gap-y-4 lg:grid-cols-3">

          {/* Tipo de Documento */}
          <CustomSelectForms
            name="documentType"
            label="Tipo de documento"
            control={control}
            options={dataDocumentTypes}
            width="100%"
          />

          {/* Número de Documento */}
          <CustomInput
            name="documentNumber"
            label="Número de documento"
            control={control}
            width="100%"
            placeholder="Ingrese el número"
          />

          {/* Botón buscar */}
          <CustomButton
            className="h-full"
            variant="primary"
            type="submit"
            sizes="sm"
            disabled={!isValid || isLoading} // ✅ CORRECTO
          >
            Buscar
          </CustomButton>

        </div>
      </form>
    </div>
  );
};
