import { CustomPopover } from "@ui/Atoms/CustomPopover";
import { useCompanyStore } from "../../company-type/store/useCompanyStore";
import { CompanyType } from "@global/constants/enums";
import { CompanyTypeByCode } from "../../natural-person/modules/statement-source-funds/adapter/format-statement-source-funds.adapter";

export const PopoverAddons = () => {
  const {company} = useCompanyStore();

  return (
    <CustomPopover
      classNameButton=""
      anchorOrigin={{ vertical: "center", horizontal: "left" }}
      transformOrigin={{ vertical: "bottom", horizontal: "right" }}
    >
      <div className="flex flex-col gap-2">
        <h6 className="text-sm font-bold text-justify mr-7">
          Otorgo mi consentimiento para que GRUPO CORIL {CompanyTypeByCode[company]} pueda tratar mis
          datos personales con las siguientes finalidades facultativas:{" "}
        </h6>
        <p className="text-xs font-normal text-justify pr-4">
          i. Evaluar si califico para contratar cualquiera de los productos y/o
          servicios ofrecidos por GRUPO CORIL {CompanyTypeByCode[company]} y/o cualquiera de las empresas
          que conforman su GRUPO ECONÓMICO.
        </p>
        <p className="text-xs font-normal text-justify pr-4">
          ii. Remitirme información, publicidad, promociones y/u ofertas sobre
          cualquiera de los productos y/o servicios ofrecidos por GRUPO CORIL{" "}
          {CompanyTypeByCode[company]} y/o cualquiera de las empresas que conforman su GRUPO ECONÓMICO, a
          través de llamadas telefónicas, SMS, correo electrónico o medios
          similares.
        </p>
        <p className="text-xs font-normal text-justify pr-4">
          iii. Invitarme a participar en estudios o investigación de mercado a
          través de cualquier de los canales antes indicados.
        </p>
      </div>
    </CustomPopover>
  );
};
