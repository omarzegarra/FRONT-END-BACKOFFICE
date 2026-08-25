export interface IUser {
  code: number | null;
  user: string;
  dni: string;
  name: string;
  patternalSurname: string;
  maternalSurname: string;
  cellphone: string;
  email: string;
  status: boolean;
  company?: string | number | null;
}