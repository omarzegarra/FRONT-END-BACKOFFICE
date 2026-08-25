export interface ITypeMovementResponse {
  id: number;
  typeName: string;
  titleCategory: string;
  titleSubcategory: string;
  rubroDebe: number;
  cuentaDebe: number;
  rubroHaber: number;
  cuentaHaber: number;
}
export interface ITypeMovement {
  code: string;
  nameMovement: string;
  dateMovement: string;
}
