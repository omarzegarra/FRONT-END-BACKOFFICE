"use client";

import { useFieldArray, useForm, useWatch } from "react-hook-form";
import {
  PooledCustomers,
  pooledCustomersSchema,
} from "../schema/pooled-customers.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { usePercentageParticipationStore } from "../store/usePercentageParticipation";
import { useEffect, useState } from "react";
import { CUSTOMER_PARTICIPANT } from "../constants";
import { useDocumentTypes } from "modules/customer-registration/hooks/customer-registration/useDocumentTypes";
import { formatPooledCustomers } from "modules/customer-registration/adapter/customer-registration.adapter";
import { useDocumentReniec } from "@global/hooks/useDocumentReniec";
import { useUpdateCustomers } from "./useUpdateCustomers";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";
import { useDisabledPooledCustomer } from "./useDisabledPooledCustomer";

export const useFormPercentageParticipation = () => {
  const [customersParticipants, setCustomersParticipants] = useState([]);

  const initialValues = usePercentageParticipationStore(
    (state) => state.initialValues
  );

  const setInitialValues = usePercentageParticipationStore(
    (state) => state.setInitialValues
  );

  const actionCard = useActionCardStore((state) => state.actionCard);

  const formPooledCustomers = useForm<PooledCustomers>({
    defaultValues: initialValues,
    resolver: yupResolver(pooledCustomersSchema),
    mode: "all",
  });

  const quantityWatch = formPooledCustomers.watch("quantity");

  const watchCustomerParticipants = useWatch({
    control: formPooledCustomers.control,
    name: "customerParticipants",
  });

  const { fields, append, remove } = useFieldArray({
    control: formPooledCustomers.control,
    name: "customerParticipants",
  });

  const { dataDocumentTypes, isFetchingDocumentTypes } = useDocumentTypes([
    "6",
  ]);

  const { isFetchingDocumentReniec, onDocumentReniec } = useDocumentReniec();

  const { onValidatePooledCustomers } = useUpdateCustomers();

  const onSubmit = async(data: PooledCustomers) => {
    debugger;
    const { customerParticipants, customer } = data;

    const mainCustomer = customerParticipants.find(
      (participant) => participant.documentNumber === customer
    );

    if (!mainCustomer) return;

    const participants = customerParticipants
      .filter((participant) => participant.documentNumber !== customer)
      .map((participant, index) => ({
        ...participant,
        index: index + 1,
      }));

    const updatedParticipants = [
      { ...mainCustomer, index: 0 },
      ...participants,
    ];

    const updatedData: PooledCustomers = {
      ...data,
      customerParticipants: updatedParticipants,
    };
    setInitialValues(updatedData);
    await onValidatePooledCustomers(updatedData);
  };

  const removePooledCustomer = () => {
    const quantity = parseInt(quantityWatch, 10);
    const currentLength = fields.length;
    const newFields = Array.from(
      { length: currentLength - quantity },
      (_, index) => currentLength - 1 - index
    );
    remove(newFields);
  };

  const { onRemovePooledCustomer } = useDisabledPooledCustomer({
    removePooledCustomer,
  });

  useEffect(() => {
    if (quantityWatch) {
      const quantity = parseInt(quantityWatch, 10);
      if (quantity > fields.length) {
        const newFields = Array.from(
          { length: quantity - fields.length },
          (_, index) => ({
            ...CUSTOMER_PARTICIPANT,
            index: index,
          })
        );
        append(newFields);
      } else if (quantity < fields.length) {
        onRemovePooledCustomer();
      }
    }
  }, [quantityWatch]);

  useEffect(() => {
    const customerValidation = watchCustomerParticipants.every((customer) =>
      Object.values(customer).every((value) => value !== "")
    );

    if (customerValidation) {
      const newFiles = formatPooledCustomers(watchCustomerParticipants);
      setCustomersParticipants(newFiles);
    }
  }, [watchCustomerParticipants, quantityWatch]);

  return {
    onSubmit,
    fields,
    dataDocumentTypes,
    isFetchingDocumentTypes,
    customersParticipants,
    onDocumentReniec,
    isFetchingDocumentReniec,
    formPooledCustomers,
  };
};
