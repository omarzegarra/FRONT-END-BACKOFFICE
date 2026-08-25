export interface IRequestQuestion {
  id?: number;
  question?: string;
  answer?: string;
  isClientOnly?: boolean;
  categoryId?: number;
  isFrequent?: boolean;
  responsible?: string; // agregado
  date?: string;        // agregado
}
