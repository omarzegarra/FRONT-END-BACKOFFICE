export interface IDataTable {
  id: number;
  documents: {
    carta: boolean;
    facturas: boolean;
  };
  nroLetter: string;
  date: string;
  customer: string;
  nroValue: string;
  investment: string;
  type: string;
  nroDoc: string;
  amount: string;
  required: string;
  dateStart: string;
  dateEnd: string;
  status: {
    coment: number;
    typeStatus: number;
  };
  valueOperation: string;
  subOperations: Omit<IDataTable, "subOperations">[];
}
