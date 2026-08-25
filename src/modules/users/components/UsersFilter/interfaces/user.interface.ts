export interface FilterUserProps {
  dni: string;
  surnames: string;
  names: string;
  email: string;
}

export interface IUserCreate {
  document: string;
  names: string;
  paternalName: string;
  maternalName: string;
  email: string;
  phone: string;
}

export interface IUser extends IUserCreate {
  cod: string;
  status: boolean;
}