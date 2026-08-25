import { CustomModal } from "@ui/CustomModal/CustomModal";
import { EditFirmanteForm } from "modules/asambleas-saf/modules/clientes/ui/EditFirmanteForm/EditFirmanteForm";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { SearchAccountsByDocumentForm } from "./SearchAccountsByDocumentForm";
import { AccountsResultTable } from "./AccountsResultTable";
import { useState } from "react";
import { getAccountsByDocument } from "modules/customer-registration/services/natural-person.service";
import { SearchAccountsByDocReq } from '../../interface/SearchAccountsByDocReq';
import { set } from 'react-hook-form';

export const ModalSearchAccountsByDoc = () => {

  const { modalSearchAssociatedAccountsByDoc: { open, closeModal } } = useConsultCard();
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (data: {
    documentType: string;
    documentNumber: string;
  }) => {
    try {
      setLoading(true);

      const body: SearchAccountsByDocReq = {
        tipoDocumento: data.documentType,
        numeroDocumento: data.documentNumber,
      }

      const response = await getAccountsByDocument(body);

      setResults(response.data);
    } catch (error) {
      console.error("Error al buscar cuentas", error);
    } finally {
      setLoading(false);
    };
  }

  return (
    <CustomModal
      onClose={closeModal}
      open={open}
      width="900px"
    >
      <div className="flex flex-col gap-6 mt-8 text-blue-400">
        <h3 className="text-center font-bold text-xl lg:text-[32px]">
          Buscar cuentas
        </h3>

        <div className="flex justify-center">
          <div className="w-full max-w-[700px]">
            <SearchAccountsByDocumentForm onSearch={handleSearch} isLoading={loading}/>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="w-full max-w-[900px]">
            <AccountsResultTable data={results} pageSize={5} />
          </div>
        </div>
      </div>
    </CustomModal>
  )
}