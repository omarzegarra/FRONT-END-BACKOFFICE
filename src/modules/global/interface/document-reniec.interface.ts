export interface IDocumentReniecResponse {
  numero:             string;
  nombreCompleto:     string;
  nombres:            string;
  apellidoPaterno:    string;
  apellidoMaterno:    string;
  codigoVerificacion: number;
  fechaNacimiento:    string;
  sexo:               string;
  estadoCivil:        string;
  departamento:       string;
  provincia:          string;
  distrito:           string;
  direccion:          string;
  direccionCompleta:  string;
  ubigeoReniec:       string;
  ubigeoSunat:        string;
}

// Respuesta de GET facturacion-st/sunat/dni/{numero}
export interface ISunatDniData {
  numero:               string;
  nombre_completo:      string;
  nombres:              string;
  apellido_paterno:     string;
  apellido_materno:     string;
  codigo_verificacion:  number;
  fecha_nacimiento:     string;
  sexo:                 string;
  estado_civil:         string;
  departamento:         string;
  provincia:            string;
  distrito:             string;
  direccion:            string;
  direccion_completa:   string;
  ubigeo_reniec:        string;
  ubigeo_sunat:         string;
  ubigeo:               string[];
}

export interface ISunatDniResponse {
  headers?: Record<string, unknown>;
  body: {
    data: ISunatDniData | null;
    ok:   boolean;
  };
  statusCode?:      string;
  statusCodeValue?: number;
}

// Respuesta de GET facturacion-st/apicorfid/sunat/ruc/{ruc}
export interface ISunatRucData {
  ruc:                                  string;
  nombre_o_razon_social:                string;
  estado:                               string;
  condicion:                            string;
  direccion:                            string;
  direccion_completa:                   string;
  departamento:                         string;
  provincia:                            string;
  distrito:                             string;
  ubigeo_sunat:                         string;
  ubigeo:                               string[];
  es_agente_de_retencion:               string;
  es_agente_de_percepcion:              string;
  es_agente_de_percepcion_combustible:  string;
  es_buen_contribuyente:                string;
}

export interface ISunatRucResponse {
  headers?: Record<string, unknown>;
  body: {
    data: ISunatRucData | null;
    ok:   boolean;
  };
  statusCode?:      string;
  statusCodeValue?: number;
}

export interface IDocumentReniec {
  number:              string;
  fullName:            string;
  givenNames:          string;
  lastNameFather:      string;
  lastNameMother:      string;
  verificationCode:    number;
  birthDate:           string;
  gender:              string;
  maritalStatus:       string;
  department:          string;
  province:            string;
  district:            string;
  address:             string;
  fullAddress:         string;
  reniecUbigeo:        string;
  sunatUbigeo:         string;
  country:             string
}
