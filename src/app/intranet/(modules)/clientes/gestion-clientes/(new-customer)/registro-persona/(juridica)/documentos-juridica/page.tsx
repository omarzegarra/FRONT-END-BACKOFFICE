import { DocumentsJurdicaContainer } from "modules/customer-registration/registration-card/juridical-person/modules/documents-juridica/DocumentsJurdicaContainer";
import { Suspense } from "react";

const DocumentsJuridicalPage = () => {
  return (
    <Suspense>
      <DocumentsJurdicaContainer />
    </Suspense>
  );
};

export default DocumentsJuridicalPage;
