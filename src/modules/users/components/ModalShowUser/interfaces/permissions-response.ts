export interface IGetPermissions {
  content:          IPermission[];
  pageable:         Pageable;
  totalPages:       number;
  totalElements:    number;
  last:             boolean;
  size:             number;
  number:           number;
  sort:             Sort;
  numberOfElements: number;
  first:            boolean;
  empty:            boolean;
}

export interface IPermission {
  codUsuario:  number;
  descModulo:  string;
  codModulo:   number;
  codMenu:     number;
  descMenu:    string;
  codOpcion:   number;
  descOpcion:  string;
  codEmpresa:  number;
  descEmpresa: string;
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
