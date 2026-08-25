import { useUserOptions } from "@global/hooks/useUserOptions";
import { useQuery } from "@tanstack/react-query";
import { getCustomerCompaniesRegister } from "../services/customer-registration.service";
import { fortmatCustomerCompanies } from "../adapter/customer-companies.adapter";
import { useTypeAccountStore } from "../registration-card/person-type/store/useTypeAccountStore";
 import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useExtraCardBodyStore } from "../registration-card/natural-person/modules/extra-card-data/store/useBodyExtraCardStore";
import { useInitialCompaniesStore } from "../store/useInitialCompaniesStore";



export const useGetCompaniesRegister = (companyCode?:string[]) => {
  const { moduleSelectedCode, optionSelectedCode, userCode } = useUserOptions();
  const typeAccount = useTypeAccountStore((state) => state.initialValues.typeAccount)
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const extraCardBody = useExtraCardBodyStore(state => state.extraCardBody);
  const initialCompaniesStore=useInitialCompaniesStore((state) => state.setCompanies)
  const initialCompaniesStoreData=useInitialCompaniesStore((state) => state)


  const {
    data: dataCustomerCompanies,
    isFetching: isFetchingCustomerCompanies,
  } = useQuery({
    queryKey: ["customerCompanies", { companyCode }],
    queryFn: async () => {
      
      let response = null
      let data=[];
      console.log(initialCompaniesStoreData);
      console.log(companyCode);
      
      /*
      if ( initialCompaniesStoreData.companies==null) {
        console.log(userCode);
        console.log(moduleSelectedCode);
        console.log(optionSelectedCode);
        console.log(customerCode);
        console.log(typeAccount);
        
          response=await getCustomerCompaniesRegister(
          userCode,
          moduleSelectedCode.toString(),
          optionSelectedCode.toString(),
          customerCode,
          typeAccount
        );
        console.log(response);
        
        initialCompaniesStore(response.data);
      }else{ 
        response=initialCompaniesStoreData;
      } 
*/
        console.log(initialCompaniesStoreData);

      
      if (initialCompaniesStoreData.companies!=null) {
        console.log("entro");
        console.log(initialCompaniesStoreData);
        
        response=initialCompaniesStoreData;
        console.log(response);

        return fortmatCustomerCompanies(response.data, companyCode)
      }
     
        response=await getCustomerCompaniesRegister(
          userCode,
          moduleSelectedCode.toString(),
          optionSelectedCode.toString(),
          customerCode,
          typeAccount
        );
        console.log(response);
        initialCompaniesStore(response.data);

       data = fortmatCustomerCompanies(response.data, companyCode);
    
     // console.log(data);
     
      return data;
    },
    initialData: [],
  });

  return {
    dataCustomerCompanies,
    isFetchingCustomerCompanies,
  };
};
