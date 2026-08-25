import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { AccordionFamilyForm } from "./AccordionFamilyForm";
import { Control, FieldErrors, UseFormWatch } from "react-hook-form";
import { LinkageDataSchema } from "../schema/linkage-data.schema";
import { FormAdditionalDataSchema } from "../../holder-data/schema/form-aditonal-data.schema";
interface FamilyListBoxProps {
  control: Control<any>;
  errors: FieldErrors<any>;
  fields: { id: string }[];
  append: (value: any) => void;
  remove: (index: number) => void;
  documentTypeData?: ISelectOptionGlobal[];
  dataTypesRelationships: ISelectOptionGlobal[];
  loadingReniec?: Record<number, boolean>;
	getDataReniec?: (docType: string, docNumber: string, index: number) => void;
}

export const FamilyListBox = ({
  control,
  errors,
  fields,
  append,
  remove,
  documentTypeData,
  dataTypesRelationships,
  loadingReniec,
  getDataReniec,
}: FamilyListBoxProps) => {
  return (
    <div>
      <div className="flex justify-between items-center">
        <div className='flex flex-col items-center gap-y-3 justify-center w-[100%]'>
          <h3 className='text-blue-400 font-medium text-lg lg:text-center w-3/4'>
            Pariente hasta segundo grado de consanguinidad y de afinidad; y del
            cónyuge o concubino
          </h3>
          <button
            className=' text-blue-400 p-4 py-3 rounded-[10px] border border-[#236BDE] mx-auto lg:w-fit lg:mx-0'
            type='button'
            onClick={() =>
              append({
                documentType: "",
                documentNumber: "",
                firstName: "",
                paternalLastName: "",
                maternalLastName: "",
                relationshipType: "",
              })
            }>
            Agregar Más +
          </button>
        </div>
      </div>

      {fields.map((field, index) => (
        <AccordionFamilyForm
          key={field.id}
          index={index}
          control={control}
          errors={errors}
          remove={remove}
          documentTypeData={documentTypeData}
          dataTypesRelationships={dataTypesRelationships}
          getDataReniec={getDataReniec}
          loadingReniec={loadingReniec}
        />
      ))}
    </div>
  );
};
