import { Control, FieldErrors, useFieldArray, UseFormWatch, useWatch } from "react-hook-form";
import { FamilyListBox } from "./FamilyListBox";
import { JuridicalListBox } from "./JuridicalListBox";
import { ISelectOptionGlobal } from "@global/interface/select.interface";
import Link from 'next/link';
import { LinkageDataSchema } from "../schema/linkage-data.schema";
import { FormAdditionalDataSchema } from "../../holder-data/schema/form-aditonal-data.schema";

export const LinkageList = ({
  control,
  errors,
  documentTypeData,
  dataTypesRelationships,
  loadingReniec,
  getDataReniec,
  loadingSunat,
  getSunatData,
  dataTypesVinculationPj
}: {
  control: Control<any>;
  errors: FieldErrors<any>;
  documentTypeData?: ISelectOptionGlobal[];
  dataTypesRelationships: ISelectOptionGlobal[];
  loadingReniec?: Record<number, boolean>;
	getDataReniec?: (docType: string, docNumber: string, index: number) => void;
  loadingSunat?: Record<number, boolean>;
	getSunatData?: (ruc: string, index: number) => void;
  dataTypesVinculationPj: ISelectOptionGlobal[];
}) => {

  const watchType = useWatch({
      control: control,
      name: "typeLinkage",
    });
  // const watchType = watch("typeLinkage");

  const familyArray = useFieldArray({
    control,
    name: "arrayLinkageFamily",
  });

  const juridicalArray = useFieldArray({
    control,
    name: "arrayLinkageJuridical",
  });

  return (
    <div className="flex flex-col gap-6 my-4">

      {/* FAMILIAR */}
      {(watchType === "1" || watchType === "3") && (
        <FamilyListBox
          control={control}
          errors={errors}
          fields={familyArray.fields}
          append={familyArray.append}
          remove={familyArray.remove}
          documentTypeData={documentTypeData}
          dataTypesRelationships={dataTypesRelationships}
          getDataReniec={getDataReniec}
          loadingReniec={loadingReniec}
        />
      )}

      {/* JURIDICO */}
      {(watchType === "2" || watchType === "3") && (
        <JuridicalListBox
          control={control}
          errors={errors}
          fields={juridicalArray.fields}
          append={juridicalArray.append}
          remove={juridicalArray.remove}
          getSunatData={getSunatData}
          loadingSunat={loadingSunat}
          dataTypesVinculationPj={dataTypesVinculationPj}
        />
      )}
    </div>
  );
};
