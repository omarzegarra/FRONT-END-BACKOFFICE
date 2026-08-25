import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { IFilterColumn } from "../interface/convocatoria.interface";

export const HEADERCOL_GESTIONCONV_TABLE = [
  {
    id: "actionGen",
    width: "110px",
    label: "Generar Docs.",
    content: ({
      toggleSelectAllRows,
      checkedValue,
      data,
    }: IFilterColumn) => (
      <div className="flex items-center justify-center gap-x-2">
        <span>Generar Docs.</span>

        <CustomCheckbox
          onChange={() => toggleSelectAllRows(data)}
          checked={checkedValue}
        />
      </div>
    )

  },
  {
    id: "codFondo",
    label: "Código",
    width: "90px"
  },
  {
    id: "nomFondo",
    label: "Fondo",
    width: "200px"
  },
  {
    id: "esquela",
    label: "Esquela de Convocatoria",
    width: "130px"
  },
  {
    id: "docInformativo",
    label: "Documento Informativo",
    width: "115px"
  },
  {
    id: "eeffAuditados",
    label: "EEFF Auditados Anuales",
    width: "130px"
  },
  {
    id: "memAnual",
    label: "Memoria Anual",
    width: "130px"
  },
  {
    id: "infoCdv",
    label: "Informe del CDV",
    width: "130px"
  },
  {
    id: "modRdp",
    label: "Modificación del RDP",
    width: "130px"
  },
  {
    id: "infAumCap",
    label: "Informe de Aumento Capital",
    width: "130px"
  },
  {
    id: "actionPub",
    width: "100px",
    label: "Publicar",
    content: ({
      toggleSelectPubAllRows,
      checkedValue,
      data,
    }: IFilterColumn) => (
      <div className="flex items-center justify-center gap-x-2">
        <span>Publicar</span>

        <CustomCheckbox
          onChange={() => toggleSelectPubAllRows(data)}
          checked={checkedValue}
        />
      </div>
    )

  },
  {
    id: "fecAvisoConv",
    label: "Fecha Aviso Convocatoria",
    width: "135px"
  },
  {
    id: "actionSend",
    width: "100px",
    label: "Enviar",
    content: ({
      toggleSelectSendAllRows,
      checkedValue,
      data,
    }: IFilterColumn) => (
      <div className="flex items-center justify-center gap-x-2">
        <span>Enviar</span>

        <CustomCheckbox
          onChange={() => toggleSelectSendAllRows(data)}
          checked={checkedValue}
        />
      </div>
    )

  },
  {
    id: "estado",
    label: "Estado",
    width: "180px"
  }
]

export const STATES_GESTION_DOCS = {
  'PENDIENTE': '1',
  'GENERADO': '2',
  'PUBLICADO': '3',
  'COMUNICADO': '4',
}

export const CODE_DOCS_CONVOC = {
  'EEFF': { ID: '3', TEXT: 'EEFF Auditados Anuales' },
  'MEM_ANUAL': {ID: '4', TEXT: 'Memoria Anual'},
  'INF_CDV': {ID: '5', TEXT: 'Informe del CDV'},
  'MOD_RDP': {ID: '6', TEXT: 'Modificación del RDP'},
  'INF_AUM': {ID: '10', TEXT: 'Informe Aumentos de Capital'}
}