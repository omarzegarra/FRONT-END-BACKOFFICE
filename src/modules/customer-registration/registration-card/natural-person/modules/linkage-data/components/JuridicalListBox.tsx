import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { AccordionJuridicalForm } from "./AccordionJuridicalForm";
interface JuridicalListBoxProps {
  control: any;
  errors: any;
  fields: any[];
  append: any;
  remove: any;
  loadingSunat?: Record<number, boolean>;
  getSunatData?: (ruc: string, index: number) => void;
  dataTypesVinculationPj: ISelectOptionGlobal[];
}
export const JuridicalListBox = ({
  control,
  errors,
  fields,
  append,
  remove,
  loadingSunat,
	getSunatData,
  dataTypesVinculationPj
}: JuridicalListBoxProps) => {
  return (
    <div>
      <div className="flex justify-between items-center">

        <div className='flex flex-col items-center gap-y-3 justify-center w-[100%]'>
          <h3 className='text-blue-400 font-medium text-lg lg:text-center w-3/4'>
            Personas jurídicas o entes jurídicos donde mantenga una participación
            igual o superior al 25% de su capital social, aporte o participación
          </h3>
          <button
            className=' text-blue-400 p-4 py-3 rounded-[10px] border border-[#236BDE] mx-auto lg:w-fit lg:mx-0'
            type='button'
            onClick={() =>
            append({
              ruc: "",
              businessName: "",
              participationPercentage: "",
              vinculation: ""
            })
          }>
            Agregar Más +
          </button>
        </div>
      </div>

      {fields.map((field, index) => (
        <AccordionJuridicalForm
          key={field.id}
          index={index}
          control={control}
          errors={errors}
          remove={remove}
          getSunatData={getSunatData}
          loadingSunat={loadingSunat}
          dataTypesVinculationPj={dataTypesVinculationPj}
        />
      ))}
    </div>
  );
};
