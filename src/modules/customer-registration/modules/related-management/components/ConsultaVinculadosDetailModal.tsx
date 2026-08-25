"use client";

import { useQuery } from "@tanstack/react-query";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { ButtonCloseModal } from "@ui/Atoms/ButtonCloseModal/ButtonCloseModal";
import { ProfileCircleIcon } from "@global/icons";
import { getRelatedById } from "../services/related-management.service";
import { mapToRelatedToFormat } from "../adapter/related-management.adapter";
import { useCompaniesRelatedList } from "../hooks/useCompaniesRelatedList";
import { useWorkingCompaniesRelatedList } from "../hooks/useWorkingCompaniesRelatedList";
import { useRelatedTypesList } from "../hooks/useRelatedTypesList";
import { useRelationsRelatedList } from "../hooks/useRelationsRelatedList";
import { useChargesRelatedList } from "../hooks/useChargesRelatedList";
import { useDocumentTypesRelatedList } from "../hooks/useDocumentTypesRelatedList";
import { usePersonTypesRelatedList } from "../hooks/usePersonTypesRelatedList";
import { useCountriesRelatedList } from "../hooks/useCountriesRelatedList";

const resolveLabel = (id: string | null | undefined, options: { value: string; label: string }[] | undefined) =>
  (options ?? []).find((opt) => opt.value === id)?.label ?? id ?? "";

const Field = ({ label, value, wrap = false }: { label: string; value: string | null | undefined; wrap?: boolean }) => (
  <div className={wrap ? "col-span-3" : undefined}>
    <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">{label}</div>
    {wrap ? (
      <div className="text-sm text-black mt-0.5 whitespace-normal break-words">{value?.trim() || "-"}</div>
    ) : (
      <div className="text-sm text-black mt-0.5 truncate" title={value}>{value?.trim() || "-"}</div>
    )}
  </div>
);

const ChipListField = ({ label, values }: { label: string; values: string[] | null | undefined }) => (
  <div className="col-span-3">
    <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">{label}</div>
    {values && values.length > 0 ? (
      <div className="flex flex-wrap gap-1.5 mt-1">
        {values.map((empresa) => (
          <span
            key={empresa}
            className="inline-flex items-center px-2 py-0.5 rounded-full bg-blue-50 text-blue-500 text-xs font-medium border border-blue-100"
          >
            {empresa.trim()}
          </span>
        ))}
      </div>
    ) : (
      <div className="text-sm text-black mt-0.5">-</div>
    )}
  </div>
);

const ParentescoChipsRow = ({
  hasFamilyLinkage,
  refs,
  documentTypesRelatedList,
}: {
  hasFamilyLinkage: boolean;
  refs: { documentType: string; documentNumber: string; name?: string }[];
  documentTypesRelatedList: { value: string; label: string }[] | undefined;
}) => {
  if (!hasFamilyLinkage || refs.length === 0) return null;
  return (
    <div className="col-span-3 flex flex-wrap gap-1.5">
      {refs.map((ref, idx) => (
        <span
          key={idx}
          className="inline-flex items-center px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 text-xs font-medium border border-gray-200"
        >
          {resolveLabel(ref.documentType, documentTypesRelatedList)} {ref.documentNumber}
          {ref.name ? ` — ${ref.name}` : ""}
        </span>
      ))}
    </div>
  );
};

const dashNum = (value: number | null | undefined, suffix = "") =>
  value === null || value === undefined ? "-" : `${value}${suffix}`;

interface Props {
  id: number | null;
  onClose: () => void;
}

export const ConsultaVinculadosDetailModal = ({ id, onClose }: Props) => {
  const { data: row, isFetching } = useQuery({
    queryKey: ["consulta-vinculado-detail", { id }],
    queryFn: async () => {
      const raw = await getRelatedById(id as number);
      return mapToRelatedToFormat(raw.data);
    },
    enabled: !!id,
  });
  const { companiesRelatedList = [] } = useCompaniesRelatedList();
  const { workingCompaniesList = [] } = useWorkingCompaniesRelatedList();
  const { relatedTypesList = [] } = useRelatedTypesList();
  const { relationsRelatedList = [] } = useRelationsRelatedList();
  const { chargesRelatedList = [] } = useChargesRelatedList();
  const { documentTypesRelatedList = [] } = useDocumentTypesRelatedList();
  const { personTypesRelatedList = [] } = usePersonTypesRelatedList();
  const { countriesRelatedList = [] } = useCountriesRelatedList();

  return (
    <CustomModal open={!!id} onClose={onClose} width="900px" hideCloseButton>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ProfileCircleIcon sx={{ fontSize: "26px", color: "#1164E7" }} />
            <h3 className="text-lg font-semibold text-blue-400">Detalle del Vinculado</h3>
          </div>
          <ButtonCloseModal onClose={onClose} className="static" />
        </div>

        {isFetching || !row ? (
          <div className="text-center text-gray-400 py-10">Cargando...</div>
        ) : (
          <div className="border border-gray-200 rounded-lg p-3">
            <div className="grid grid-cols-3 gap-3">
              <Field label="Empresa" value={resolveLabel(row.companyCode, companiesRelatedList)} />
              <Field label="Tipo de vinculación" value={resolveLabel(row.linkageTypeId, relatedTypesList)} />
              <Field label="Subtipo vinculación" value={row.linkageSubtype} />
              <Field label="Tipo de documento" value={resolveLabel(String(row.documentType), documentTypesRelatedList)} />
              <Field label="Tipo de persona" value={resolveLabel(row.personType, personTypesRelatedList)} />
              <Field label="N° Documento" value={row.documentNumber} />
              <Field label="Nombre / Razón Social" value={row.fullName} />
              <Field label="País" value={resolveLabel(row.countryCode, countriesRelatedList)} />
              <Field label="Relación" value={resolveLabel(row.relationId, relationsRelatedList)} />
              <Field label="Cargo" value={resolveLabel(String(row.positionId), chargesRelatedList)} />
              <Field label="% Participación" value={dashNum(row.participationPercentage, "%")} />
              <Field label="Estado" value={row.status === "A" ? "Activo" : row.status === "I" ? "Inactivo" : row.status} />
              <Field label="Fecha inicio" value={row.startDate} />
              <Field label="Fecha fin" value={row.endDate} />
              <Field label="¿Financiamiento?" value={row.isFinanced ? "Sí" : "No"} />
              {row.isFinanced && <Field label="Moneda" value={row.financingCurrency} />}
              {row.isFinanced && <Field label="Importe financiamiento" value={dashNum(row.financingAmount)} />}
              <ChipListField
                label="Empresas vinculadas"
                values={row.linkedCompanies?.map((code) => resolveLabel(code, companiesRelatedList))}
              />
              <Field label="Empresa donde labora" value={resolveLabel(row.workingCompany, workingCompaniesList)} wrap />
              <Field label="Vinculación Origen" value={row.familyLinkage ? "Sí" : "No"} />
              <Field label="Criterio de vinculación" value={row.linkageCriteria} />
              <ParentescoChipsRow
                hasFamilyLinkage={!!row.familyLinkage}
                refs={row.familyLinkageRefs ?? []}
                documentTypesRelatedList={documentTypesRelatedList}
              />
            </div>
          </div>
        )}
      </div>
    </CustomModal>
  );
};
