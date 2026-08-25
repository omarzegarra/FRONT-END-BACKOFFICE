import { IAddUserRequest } from "./add-user-request.interface";

export interface IEditUserRequest  extends IAddUserRequest {
  pass: string;
  est: boolean;
}