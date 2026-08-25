export interface IUserResponse {
  content:          User[];
  pageable:         Pageable;
  totalElements:    number;
  totalPages:       number;
  last:             boolean;
  size:             number;
  number:           number;
  sort:             Sort;
  numberOfElements: number;
  first:            boolean;
  empty:            boolean;
}

export interface User {
  codusu:  number;
  usu:     string;
  dni:     string;
  nom:     string;
  apepat:  string;
  apemat:  string;
  celular: string;
  correo:  string;
  est:     boolean;
  codemp?: number;
}

export interface Pageable {
  pageNumber: number;
  pageSize:   number;
  sort:       Sort;
  offset:     number;
  paged:      boolean;
  unpaged:    boolean;
}

export interface Sort {
  empty:    boolean;
  sorted:   boolean;
  unsorted: boolean;
}
