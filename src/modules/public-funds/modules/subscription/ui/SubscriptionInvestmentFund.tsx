import { useSubscriptionContext } from "../provider/SubscriptionFundProvider";
import { FilterSubscriptionFund } from "./components/HeaderSubscriptionFund/FilterRegisterRequest"
import { ModalCancelRequest } from "./components/ModalCancelRequest/ModalCancelRequest";
import { ModalInvestmentInfo } from "./components/ModalInvestmentInfo/ModalInvestmentInfo";
import { ModalShowCertificate } from "./components/ModalShowCertificate/ModalShowCertificate";
import { ModalShowSignedDoc } from "./components/ModalShowSignedDoc/ModalShowSignedDoc";
import { ModalUploadSignedDoc } from "./components/ModalUploadSignedDoc/ModalUploadSignedDoc";
import { TableInvestmentRequestPropio } from "./components/TableRegisterRequest/TableInvestmentRequestPropio"

export const SubscriptionInvestmentFund = () => {

  const {
    modalCancelRequest,
    modalUploadSignedDoc,
    modalShowSignedDoc,
    modalInvestmentInfo,
    modalShowCertificate
  } = useSubscriptionContext();

  return (
    <>
      {
        modalShowCertificate.open && (
          <ModalShowCertificate
            isOpen={modalShowCertificate.open}
            onClose={modalShowCertificate.closeModal}
          />
        )
      }
      {
        modalCancelRequest.open && (
          <ModalCancelRequest
            isOpen={modalCancelRequest.open}
            onClose={modalCancelRequest.closeModal}
          />
        )
      }
      {
        modalUploadSignedDoc.open && (
          <ModalUploadSignedDoc
            isOpen={modalUploadSignedDoc.open}
            onClose={modalUploadSignedDoc.closeModal}
          />
        )
      }
      {
        modalShowSignedDoc.open && (
          <ModalShowSignedDoc />
        )
      }
      {
        modalInvestmentInfo.open && (
          <ModalInvestmentInfo
            isOpen={modalInvestmentInfo.open}
            onClose={modalInvestmentInfo.closeModal}
          />
        )
      }
      <div className='flex flex-col gap-8'>
        <FilterSubscriptionFund />
        <TableInvestmentRequestPropio />
      </div>
    </>
  );
}