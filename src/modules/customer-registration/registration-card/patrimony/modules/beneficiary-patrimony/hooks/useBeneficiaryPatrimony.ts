import { yupResolver } from "@hookform/resolvers/yup";
import { useDocumentTypes } from "modules/customer-registration/hooks/customer-registration/useDocumentTypes";
import { useGetBeneficiaryType } from "modules/customer-registration/hooks/customer-registration/useGetBeneficiaryType";
import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { beneficiariesPatrimonyArrayDataSchema, BeneficieariesPatrimonyArrayDataSchema } from "../schema/beneficiary.schema";
import { useBeneficiaryPatrimonyDataStore } from "../store/useBeneficiaryDataStore";
import { DEFAULT_FORM_BENEFICIARY_PATRIMONY } from "modules/customer-registration/registration-card/juridical-person/const";

export const useBeneficiaryPatrimony = () => {
	const setIsCompleted = useBeneficiaryPatrimonyDataStore(
		(state) => state.setIsCompleted
	);
	const isCompleted = useBeneficiaryPatrimonyDataStore((state) => state.isCompleted);
	const setBeneficiaries = useBeneficiaryPatrimonyDataStore(
		(state) => state.setBeneficiaries
	);
	const beneficiariesArray = useBeneficiaryPatrimonyDataStore(
		(state) => state.beneficiaries
	);

	const formBeneficiary = useForm<BeneficieariesPatrimonyArrayDataSchema>({
		mode: "onChange",
		resolver: yupResolver(beneficiariesPatrimonyArrayDataSchema),
		defaultValues: {
			beneficiaries: beneficiariesArray,
		},
	});

	const [openIndex, setOpenIndex] = useState(0);

	const { dataDocumentTypes: dataDocuments } = useDocumentTypes();
	const { data: dataBeneficiaryType } = useGetBeneficiaryType();

	const handleChangeOpenIndex = (index: number) => {
		setOpenIndex(index);
	};

	const addBeneficiary = () => {
		if (!formBeneficiary.formState.isValid)
			return toast.error(
				"Complete todos los campos o corrija los que tengan errores para agregar un beneficiario"
			);
		append(DEFAULT_FORM_BENEFICIARY_PATRIMONY);
		setOpenIndex(fields.length);
	};

	const { fields, append, remove } = useFieldArray({
		control: formBeneficiary.control,
		name: "beneficiaries",
	});

	const removeBeneficiary = async (
		index: number,
	) => {
		remove(index);
		setOpenIndex((prev) => prev - 1);
	};


	const submitAllForms = async (data: BeneficieariesPatrimonyArrayDataSchema) => {
		setBeneficiaries(data.beneficiaries);
		setIsCompleted(true);
	};

	return {
		fields,
		addBeneficiary,
		removeBeneficiary,
		openIndex,
		handleSubmit: formBeneficiary.handleSubmit(submitAllForms),
		documentTypes: dataDocuments,
		handleChangeOpenIndex,
		dataBeneficiaryType,
		formBeneficiary,
		isCompleted
	};
};
