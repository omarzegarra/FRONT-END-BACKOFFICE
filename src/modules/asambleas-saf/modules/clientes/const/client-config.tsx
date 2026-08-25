import { Option } from "@ui/Atoms/ExtendableSelect/ExtendableSelect";
import { ClientesFilterSchema } from "../schema/clientes.schema";
import { AddFirmanteSchema } from "../schema/firmante.schema";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { IFilterColumn } from "../interface/clients.interface";
import { RepMasivoSchema } from "../schema/rep-masivo.schema";

export const DEFAULT_CLIENTES_FILTER: ClientesFilterSchema = {
    officialCode: null,
    clientCode: null,
    closingDate: "",
    cpEnabled: ""
}

export const DEFAULT_VALUES_FIRMANTE_SCHEMA: AddFirmanteSchema = {
    officialCode: "",
    clientCode: "",
    cpEnabled: "",
    subjectCpType: "",
    signatoryName: "",
    signatoryLastName: "",
    signatoryDocNumber: "",
    signatoryPhoneNumber: "",
    signatoryEmail: "",
    signatureType: "",
    funcGeneral: ""
}

export const DEFAULT_VALUES_REPMASIVO_SCHEMA: RepMasivoSchema = {
    subjectCpType: "",
    signatoryName: "",
    signatoryLastName: "",
    signatoryDocNumber: "",
    signatoryPhoneNumber: "",
    signatoryEmail: "",
    signatureType: "",
    funcGeneral: ""
}

export const HABILITACION_CP: Option[] = [
    { label: "Si", value: "1" },
    { label: "No", value: "0" },
    { label: "Falta Configurar", value: "3" }
]

export const HABILITACION_CP_ADD_FIRMANTE: Option[] = [
    { label: "Si", value: "1" },
    { label: "No", value: "0" },
]

export const TABLE_CLIENTES_COLUMNS = [
    {
        id: "action",
        width: "80px",
        label: "Generar CP",
        content: ({
          toggleSelectAllRows,
          checkedValue,
          data,
        }: IFilterColumn) => (
            <CustomCheckbox
              onChange={() => toggleSelectAllRows(data)}
              checked={checkedValue}
            />
        )
    
      },
    {
        id: "editar",
        label: "Editar",
        width: "80px"
    },
    {
        id: "codigo",
        label: "Código",
        width: "100px"
    },
    {
        id: "participe",
        label: "Partícipe",
        width: "180px"
    },
    {
        id: "participacion-fondos",
        label: "Participación en Fondos",
        width: "130px"
    },
    {
        id: "CPHabilitado",
        label: "Genera Carta Poder",
        width: "130px"
    },
    {
        id: "sujetoCp",
        label: "Representante Carta Poder",
        width: "150px"
    },
    {
        id: "nombreCp",
        label: "Nombre Completo Representante CP",
        width: "200px"
    },
    {
        id: "nDocCp",
        label: "N° Doc. Identidad Representante CP",
        width: "150px"
    },
    {
        id: "tel-cel",
        label: "Teléfono/Celular Representante CP",
        width: "150px"
    },
    {
        id: "emailCp",
        label: "Email Representante CP",
        width: "150px"
    },
    {
        id: "tipo-firma",
        label: "Tipo de Firma CP",
        width: "150px"
    },
    {
        id: "email-firmante",
        label: "Email del Partícipe",
        width: "150px"
    }
]

export const TABLE_PARTICIPACIONES_CLIENTE = [
     {
        id: "codigo",
        label: "Código de Fondo",
        width: "100px"
    },
    {
        id: "fondo",
        label: "Fondo",
        width: "200px"
    },
    {
        id: "cuotas",
        label: "Cuotas disponibles",
        width: "100px"
    },
]