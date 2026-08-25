import { useForm, useWatch } from "react-hook-form";
import {
  filterRegisterOrdersSchema,
  FilterRegisterOrdersSchema,
} from "../../../schema/filter-register-orders.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { DEFAULT_VALUES_FILTER_REGISTER_ORDERS } from "../../../const";
import { useRegisterOrders } from "../../../provider/RegisterOrdersProvider";
import { useGetListClients } from "../../../hooks/useGetListClients";
import { useEffect, useState } from "react";
import { useGetListEstadosV1 } from "../../../hooks/useGetListEstadosV1";
import { useGetListBrokersV1 } from "../../../hooks/useGetListBrokersV1";
import { INITIAL_VALUES_URL, useQueryParamsOrdersStore } from "../../../store/useQueryParamsOrdersStore";
import { useOrderSSE } from "../../../hooks/useOrderSSE";
import { useGetListInstruments } from "../../../hooks/useGetListInstruments";
import { useGetListPriceType } from "../../../hooks/useGetListPriceType";
import { useModal } from "@global/hooks/useModal";

export const useFilterRegisterOrders = () => {
  const [search, setSearch] = useState("");
  const [searchValue, setSearchValue] = useState("");

  const { control, handleSubmit, reset, setValue } = useForm<FilterRegisterOrdersSchema>({
    defaultValues: DEFAULT_VALUES_FILTER_REGISTER_ORDERS,
    mode: "all",
    resolver: yupResolver(filterRegisterOrdersSchema),
  });

  const broker: string[] = useWatch({ control, name: 'broker' }) ?? [];
  const brokerJoined = broker.join(',');
  const singleBroker = broker.length === 1 ? broker[0] : '';

  const { modalMassRegistration, modalManageOrder, setOrder, isTransmissionActive, toggleTransmission } = useRegisterOrders();
  // SSE desacoplado del toggle "Transmisión activada" (decisión confirmada vía Jira HU-8/PYMS-1979
  // — ver CLAUDE.md raíz): la bandeja debe actualizarse en vivo para todos los operadores sin
  // importar el estado del toggle de cada uno, así que la conexión siempre está activa.
  const { sseStatus } = useOrderSSE();

  // Alerta de confirmación al desactivar transmisión (Figma "Transmisión desactivada/Alerta
  // desactivar transmisión", 2026-07-30) — solo se confirma al APAGAR el toggle; activarlo no
  // necesita confirmación, ya que no interrumpe nada en curso.
  const modalConfirmDeactivateTransmission = useModal();

  const handleToggleTransmission = () => {
    if (isTransmissionActive) {
      modalConfirmDeactivateTransmission.openModal();
    } else {
      toggleTransmission();
    }
  };

  const handleConfirmDeactivateTransmission = () => {
    toggleTransmission();
    modalConfirmDeactivateTransmission.closeModal();
  };

  const { clientsList, isFetchingClients } = useGetListClients(search);
  const { instrumentsList, isFetchingInstruments } = useGetListInstruments(searchValue, singleBroker);
  const { estadosList } = useGetListEstadosV1();
  const { brokersList } = useGetListBrokersV1();
  const { priceTypeList, isFetchingPriceType } = useGetListPriceType();

  useEffect(() => {
    setValue('value', '');
    setSearchValue('');
  }, [brokerJoined, setValue]);

  const setBodyRequest = useQueryParamsOrdersStore((state) => state.setBodyRequest);
  const setParams = useQueryParamsOrdersStore((state) => state.setUrlParams);

  const onSubmit = (data: FilterRegisterOrdersSchema) => {
    setBodyRequest(data);
    setParams(INITIAL_VALUES_URL);
  };

  const handleResetForm = () => {
    useQueryParamsOrdersStore.getState().resetState();
    reset(DEFAULT_VALUES_FILTER_REGISTER_ORDERS);
    setSearchValue('');
  };

  const openRegisterOrderModal = () => {
    setOrder(null);
    modalManageOrder.openModal();
  };

  return {
    control,
    setValue,
    handleSubmit: handleSubmit(onSubmit),
    handleResetForm,
    modalMassRegistration,
    openRegisterOrderModal,
    clientsList,
    setSearch,
    isFetchingClients,
    brokersList,
    priceTypeList,
    isFetchingPriceType,
    orderStatusList: estadosList,
    instrumentsList,
    isFetchingInstruments,
    setSearchValue,
    isTransmissionActive,
    handleToggleTransmission,
    modalConfirmDeactivateTransmission,
    handleConfirmDeactivateTransmission,
    sseStatus,
  };
};
