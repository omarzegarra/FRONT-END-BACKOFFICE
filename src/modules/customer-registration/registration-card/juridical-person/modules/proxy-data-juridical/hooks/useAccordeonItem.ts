import { useForm } from "react-hook-form";
import { ProxyDataForm, proxyDataFormSchema } from "../schemas/proxy.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { formatJuridicalProxyDataAdapter } from "../adapter/format-juridical-proxy-data.adapter";
import {
  registerJuridicalProxyData,
  removeProxyJuridical,
} from "modules/customer-registration/services/jurical-person.service";
import { toast } from "react-toastify";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { IRemoveBodyShort } from "modules/customer-registration/interface/response-customer-registration";
import { DEFAULT_VALUES_PROXIES_JURIDICAL } from "../const";
import { useModal } from "@global/hooks/useModal";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useGeneralDataJuridicalStore } from "modules/customer-registration/registration-card/juridical-person/modules/general-data-juridical/store/useGeneralDataJuridicalStore";
import { CountryCode, DocType } from "@global/constants/enums";

export function useAccordionItem({
  item,
  onSave,
  onDelete,
  onCancelNew,
  items,
}) {
  const { id, status, data } = item;
  const generalData = useGeneralDataJuridicalStore((s) => s.initialValues);

  // Para un apoderado nuevo prellenamos los datos de poder con los del titular:
  // el N° de partida registral se reutiliza y, si el titular se consultó por RUC
  // (SUNAT), el país de inscripción del poder es Perú por defecto.
  const DEFAULT_DATA =
    data ?? {
      ...DEFAULT_VALUES_PROXIES_JURIDICAL,
      registrationNumber: generalData.inscriptionNumber ?? "",
      inscriptionCountryPower:
        generalData.documentType === DocType.RUC ? CountryCode.PERU : "",
    };
  
  const isOpen = status === "new" || status === "editing";
  const form = useForm<ProxyDataForm>({
    resolver: yupResolver(proxyDataFormSchema),
    defaultValues: DEFAULT_DATA,
    mode: "all",
    criteriaMode: "all",
  });
  const setLoader = useLoaderStore((state) => state.setLoader);
  const secuentialCodeWatch = form.watch("secuentialCode");
  const clientCode = useClientRegisterStore((state) => state.clientCode);
  const companyCode = useCompanyStore((state) => state.company);
  const userName = useAuthStore((state) => state.user);
  const deleteModalProxy = useModal()

  const { mutateAsync: registerProxyMutation } = useMutation({
    mutationFn: async (body: ProxyDataForm) => {
      setLoader(true);
      const formatData = formatJuridicalProxyDataAdapter({
        clientCode: clientCode,
        companyCode: companyCode,
        proxies: body,
        userName,
      });

      const raw = await registerJuridicalProxyData(formatData);

      if (raw.data?.codigoSecuencial) {
        form.setValue("secuentialCode", raw.data.codigoSecuencial, {
          shouldValidate: true,
        });
      }

      return raw;
    },
    onSuccess: () => {
      if(status === "editing") {
        toast.success("Apoderado actualizado correctamente");
      } else {
        toast.success("Apoderado registrado correctamente");
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync: onRemoveProxy } = useMutation({
    mutationKey: ["remove-proxy-juridical"],
    mutationFn: (body: IRemoveBodyShort) => removeProxyJuridical(body),
    onSuccess: () => {
      toast.success("Apoderado eliminado correctamente");
      deleteModalProxy.closeModal()
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSave = async (data: ProxyDataForm) => {
    const findOne = items.find(
      (i) => i.data?.documentNumber === data.documentNumber,
    );

    if (findOne) {
      toast.error("Ya existe un registro con el mismo documento");
      return;
    }

    const res = await registerProxyMutation(data);

    if(res.status === "SUCCESS") {
      onSave(id, data);
    }
  };

  const handleUpdate = async (currentData: ProxyDataForm) => {
    await registerProxyMutation(currentData);
    const updatedData = { ...data, ...currentData };
    onSave(id, updatedData);
  };

  const handleDelete = async () => {
    if (String(secuentialCodeWatch) === "0") onDelete(id);

    const response = await onRemoveProxy({
      nroDoc: data.documentNumber,
      tipoDoc: data.documentType,
      codCliente: clientCode,
    });

    if (response.status) {
      onDelete(id);
    }
  };

  const handleCancel = () => {
    if (status === "new") {
      onCancelNew(id);
      return;
    };

    deleteModalProxy.openModal()
  };

  const onSubmit = (data: ProxyDataForm) => {
    if (status === "new") {
      handleSave(data);
      return;
    };
    handleUpdate(data);
  };

  return {
    isOpen,
    form,
    handleSave,
    handleUpdate,
    handleDelete,
    handleCancel,
    data,
    status,
    id,
    handleSubmit: form.handleSubmit(onSubmit),
    isValid: form.formState.isValid,
    deleteModalProxy,
    errors: form.formState.errors
  };
}
