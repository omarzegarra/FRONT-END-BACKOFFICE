import { BASE_INTRANET } from "@global/constants/enums";
import { LayoutCustomerRegistration } from "../LayoutCustomerRegistration";
import { SelectProductType } from "./components/SelectProductType";

export const ProductTypeBox = () => {
  return (
    <LayoutCustomerRegistration
      subtitle="Bienvenido al registro de Clientes"
      title="Selecciona el tipo de producto que desea registrar"
      path={`/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/tipo-empresa`}
    >
      <SelectProductType />
    </LayoutCustomerRegistration>
  );
};
