import { useFormContext } from "react-hook-form";
import { LinkagePepToogle } from "./LinkagePepToogle";
import { WhatIsPepPopover } from "./WhatIsPepPopover";
import { CompanyType } from "@global/constants/enums";

export const PepDataForm = () => {
  const {
    control,
    formState: { errors },
    watch,
  } = useFormContext();

  const watchPep = watch("isPep");
  const watchFamily = watch("hasFamilyLinkage");
  const watchJuridical = watch("hasJuridicalLinkage");
  const watchCompany = watch("company");

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-2">
        <h2 className="text-xl font-medium">Declaración PEP</h2>
        <WhatIsPepPopover />
      </header>

      {(watchCompany === CompanyType.ST) && (
          <LinkagePepToogle
            name="isPep"
            title="Es PEP"
            typeLinkage="pep"
            control={control}
            isToggle={watchPep}
            description="Ejerce o ejerció funciones públicas relevantes."
          />
        )}

      <LinkagePepToogle
        control={control}
        typeLinkage="family"
        name="hasFamilyLinkage"
        isToggle={watchFamily}
        title="Vinculación Familiar"
        description="Parientes hasta segundo grado de consanguinidad y de afinidad; incluye familiares del cónyuge o concubino."
      />

      <LinkagePepToogle
        control={control}
        isToggle={watchJuridical}
        typeLinkage="juridical"
        name="hasJuridicalLinkage"
        title="Participación en personas o ente jurídico"
        description="Personas jurídicas o entes jurídicos donde mantenga una participación igual o superior al 25% de su capital social, aporte o participación"
      />
    </div>
  );
};
