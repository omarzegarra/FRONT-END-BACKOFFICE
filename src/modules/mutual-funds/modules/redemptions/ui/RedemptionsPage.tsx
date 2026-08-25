import { downloadFile } from "@global/utils/donwloadFile.util";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import swal from "sweetalert";
import dayjs from "dayjs";
import { useGetFMParticipants } from "modules/mutual-funds/modules/calculator/hooks/useGetFMParticipants";
import {
  downloadSignedRescueService,
  generateRescuePdfService,
  getAccessProfileService,
  getRescueByCodeService,
  getRescueDetailService,
  listAccountsByParticipantAndCurrencyService,
  listFundsService,
  listParticipantsService,
  listPromotersService,
  listRescueBanksService,
  listRescuesService,
  listRescueStatesService,
  saveRescueService,
  updateRescueStatusService,
  uploadSignedRescueService,
} from "../services/redemptions.service";
import { IRescueDetail, IRescueRegisterForm, IRescueRow } from "../interfaces/redemptions.interface";
import { RedemptionsFilters, RedemptionsFilterFormValues } from "./components/RedemptionsFilters";
import { RedemptionsTable } from "./components/RedemptionsTable";
import { ReviewRescueModal } from "./components/ReviewRescueModal";
import { UploadSignedRescueModal } from "./components/UploadSignedRescueModal";
import { ViewerRescueModal } from "./components/ViewerRescueModal";
import { RegisterRescueModal } from "./components/RegisterRescueModal";
import {
  ACCOUNT_TYPE_OPTIONS,
  CURRENCY_OPTIONS,
  INITIAL_RESCUE_REGISTER_FORM,
  RESCUE_TYPE_OPTIONS,
} from "../constants/redemptions.constants";
import { validateCCI } from "../utils/redemptions.utils";

const PROFILE_FUNCIONARIO = "F";
const PROFILE_OPERACIONES = "O";
const PROFILE_LEGAL = "L";

export type RescueProfile = typeof PROFILE_FUNCIONARIO | typeof PROFILE_OPERACIONES | typeof PROFILE_LEGAL;

interface RedemptionsPageProps {
  forcedProfile?: RescueProfile;
}

const today = dayjs().format("YYYY-MM-DD");

export const RedemptionsPage = ({ forcedProfile }: RedemptionsPageProps) => {
  const { code: userCode, user } = useAuthStore();

const [loading, setLoading] = useState(false);
  const [loadingParticipants, setLoadingParticipants] = useState(false);
  const [accesos, setAccesos] = useState("");
  const [participantSearchTerm, setParticipantSearchTerm] = useState("");

  const {
    control: filterControl,
    watch: watchFilter,
    setValue: setFilterValue,
    handleSubmit: handleFilterSubmit,
    reset: resetFilters,
  } = useForm<RedemptionsFilterFormValues>({
    defaultValues: {
      participant: "",
      status: "",
      fund: "",
      executionDate: "",
      registerDate: today,
    },
  });

  const [funds, setFunds] = useState<any[]>([]);
  const [states, setStates] = useState<any[]>([]);
  const [participants, setParticipants] = useState<any[]>([]);
  const [rescues, setRescues] = useState<IRescueRow[]>([]);
  const [urlParams, setUrlParams] = useState({ page: 1, size: 5 });
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [registerOpen, setRegisterOpen] = useState(false);
  const [registerForm, setRegisterForm] = useState<IRescueRegisterForm>(INITIAL_RESCUE_REGISTER_FORM);
  const [promoters, setPromoters] = useState<any[]>([]);
  const [banks, setBanks] = useState<any[]>([]);
  const [accountsInFile, setAccountsInFile] = useState<any[]>([]);

  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewData, setReviewData] = useState<IRescueDetail | null>(null);
  const [reviewCode, setReviewCode] = useState<number>(0);
  const [reviewObservation, setReviewObservation] = useState("");

  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadCode, setUploadCode] = useState(0);
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerData, setViewerData] = useState<{ codigo: number; url: string; ext: string; estado2: number; estado3: number; documentoFlag: number }>({
    codigo: 0,
    url: "",
    ext: "",
    estado2: 0,
    estado3: 0,
    documentoFlag: 0,
  });
  const [viewerObservation, setViewerObservation] = useState("");
  const [showViewerObservation, setShowViewerObservation] = useState(false);
  const viewerBlobUrlRef = useRef<string | null>(null);

  const hasAccess = (profile: string) => accesos?.toString().includes(profile);

  const canCreate = useMemo(() => hasAccess(PROFILE_FUNCIONARIO), [accesos]);

  const participantOptions = useMemo(
    () => participants.map((p) => ({ value: String(p.codigo), label: `${p.codigo} - ${p.nombre}` })),
    [participants]
  );

  const filterStateOptions = useMemo(
    () => states.map((s) => ({ value: String(s.codigo), label: s.nombre })),
    [states]
  );

  const filterFundOptions = useMemo(
    () => funds.map((f) => ({ value: String(f.codigo), label: f.nombre })),
    [funds]
  );

  const registerFundOptions = useMemo(
    () => funds.map((f) => ({ value: String(f.codigo), label: f.nombre })),
    [funds]
  );

  const registerPromoterOptions = useMemo(
    () => promoters.map((p) => ({ value: String(p.codigo), label: p.nombre })),
    [promoters]
  );

const accountFileOptions = useMemo(
    () => [
      ...accountsInFile.map((a: any, index: number) => ({
        value: `${a.cta}#${a.idbanco}#${a.idmoneda}#${a.cci}`,
        label: `${a.banco} ${a.tipocta} ${a.cta} en ${a.moneda}`,
      })),
    ],
    [accountsInFile]
  );

const bankOptions = useMemo(
    () => {
      const uniqueBanks = banks.reduce((acc: any[], bank) => {
        // Check if a bank with the same name already exists
        const exists = acc.some((b) => b.nombre === bank.nombre);
        if (!exists) {
          acc.push(bank);
        }
        return acc;
      }, []);
      return uniqueBanks.map((b) => ({ value: String(b.codigo), label: b.nombre }));
    },
    [banks]
  );

const selectedFilterFund = watchFilter("fund") || "0";
  const [filterParticipantSearch, setFilterParticipantSearch] = useState("");

  const { participantsList: filterParticipantsList, isFetchingParticipants: isFetchingFilterParticipants } = useGetFMParticipants(
    selectedFilterFund,
    filterParticipantSearch,
    true,
    userCode ?? ""
  );

  // Register modal participant search
  const [registerParticipantSearch, setRegisterParticipantSearch] = useState("");
  const [registerModalOpen, setRegisterModalOpen] = useState(false);

  const { participantsList: registerParticipantsList, isFetchingParticipants: isFetchingRegisterParticipants } = useGetFMParticipants(
    registerForm.codigoFondo,
    registerParticipantSearch,
    registerModalOpen,
    userCode ?? ""
  );

  const loadBaseData = async () => {
    if (!userCode) return;
    setLoading(true);
    try {
      const codSubFun = new URLSearchParams(window.location.search).get("subfuncion.codSubFunc") ?? "191";
      setLoadingParticipants(true);
const [fundResult, stateResult, participantResult, accessResult] = await Promise.allSettled([
        listFundsService(),
        listRescueStatesService(),
        listParticipantsService(userCode, "", selectedFilterFund),
        getAccessProfileService(codSubFun),
      ]);

      if (fundResult.status === "fulfilled") {
        setFunds(fundResult.value ?? []);
      } else {
        setFunds([]);
      }

      if (stateResult.status === "fulfilled") {
        setStates(stateResult.value ?? []);
      } else {
        setStates([]);
      }

      if (participantResult.status === "fulfilled") {
        setParticipants(participantResult.value ?? []);
      } else {
        setParticipants([]);
      }
      setLoadingParticipants(false);

      if (forcedProfile) {
        setAccesos(forcedProfile);
      } else if (accessResult.status === "fulfilled") {
        setAccesos(accessResult.value ?? "");
      } else {
        setAccesos("");
      }

      if (fundResult.status === "rejected" || stateResult.status === "rejected" || participantResult.status === "rejected") {
        toast.warning("Algunos catálogos no se pudieron cargar por completo");
      }

      if (!forcedProfile && accessResult.status === "rejected") {
        toast.warning("No se pudo cargar el perfil de acceso");
      }
    } catch {
      toast.error("No se pudo cargar la configuración de rescates");
    } finally {
      setLoading(false);
    }
  };

  const loadRescues = async () => {
    if (!userCode) return;

    const codigoFondo = watchFilter("fund") || "0";
    const codigoParticipe = watchFilter("participant") || "0";
    const estado = watchFilter("status") || "0";
    const fechaEjecucion = watchFilter("executionDate") || "";
    const fechaRegistro = watchFilter("registerDate") || "";

    setLoading(true);
    try {
      const data = await listRescuesService({
        codigoFondo,
        codigoParticipe,
        fechaEjecucion,
        estado,
        fechaRegistro,
        nombreUsuario: hasAccess(PROFILE_FUNCIONARIO) ? user : "",
        codUsu: userCode,
        page: urlParams.page,
        size: urlParams.size,
      });
      setRescues(data.content ?? []);
      setTotalElements(data.totalElements ?? 0);
      setTotalPages(data.totalPages ?? 0);
    } catch {
      toast.error("No se pudo listar solicitudes de rescate");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBaseData();
  }, [userCode]);

  useEffect(() => {
    if (!userCode) return;

setFilterValue("participant", "");
    setLoadingParticipants(true);
    listParticipantsService(userCode, "", selectedFilterFund)
      .then((list) => setParticipants(list ?? []))
      .catch(() => setParticipants([]))
      .finally(() => setLoadingParticipants(false));
  }, [userCode, selectedFilterFund, setFilterValue]);

useEffect(() => {
    if (!userCode || !registerOpen) return;

    listParticipantsService(userCode, "", registerForm.codigoFondo)
      .then((list) => setParticipants(list ?? []))
      .catch(() => setParticipants([]));
  }, [userCode, registerOpen, registerForm.codigoFondo]);

  useEffect(() => {
    if (!accesos) return;
    loadRescues();
  }, [accesos, urlParams.page, urlParams.size]);

  const updateUrlParams = (data: Partial<{ page: number; size: number }>) => {
    setUrlParams((prev) => ({ ...prev, ...data }));
  };

  const handleSearchSubmit = async () => {
    if (urlParams.page !== 1) {
      updateUrlParams({ page: 1 });
      return;
    }
    await loadRescues();
  };

  const loadAccountsByParticipantAndCurrency = async (codigoParticipe: string, moneda: string) => {
    if (codigoParticipe === "0") {
      setAccountsInFile([]);
      return;
    }
    const list = await listAccountsByParticipantAndCurrencyService(codigoParticipe, moneda);
    setAccountsInFile(list);
  };

const openRegister = async (codigoRescate = 0) => {
    setRegisterForm({ ...INITIAL_RESCUE_REGISTER_FORM, codigoRescate });
    setAccountsInFile([]);
    setRegisterModalOpen(true);

    try {
      const [promData, banksData] = await Promise.all([listPromotersService(), listRescueBanksService()]);
      setPromoters(promData);
      setBanks(banksData);

      if (codigoRescate > 0) {
        const rescue = await getRescueByCodeService(codigoRescate);
        if (rescue) {
          const participant = participants.find((p) => Number(p.codigo) === Number(rescue.codigoParticipe));

          const next = {
            codigoRescate,
            participe: participant ? `${participant.codigo} - ${participant.nombre}` : String(rescue.codigoParticipe),
            codigoParticipe: String(rescue.codigoParticipe),
            codigoFondo: String(rescue.codigoFondo ?? "0"),
            codigoPromotor: String(participant?.codigoPromotor ?? "0"),
            tipoRescate: String(rescue.tipoRescate ?? "0"),
            ctaBancaria: "2",
            cantidad: String(rescue.cantidad ?? "0"),
            bancoCC: rescue.bancoCC ?? "",
            bancoCodigo: String(rescue.bancoCodigo ?? "0"),
            tipoCuenta: rescue.tipoCuenta ?? "",
            moneda: String(rescue.moneda ?? "1"),
            bancoCCI: rescue.bancoCCI ?? "",
            fechaEjecucion: rescue.fechaEjecucion ?? "",
          };

          setRegisterForm(next);

          await loadAccountsByParticipantAndCurrency(next.codigoParticipe, next.moneda);
        }
      }
      setRegisterOpen(true);
    } catch {
      toast.error("No se pudo abrir el registro de rescate");
    }
  };

  const handleRegisterFieldChange = (field: keyof IRescueRegisterForm, value: string) => {
    setRegisterForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleParticipantChange = async (value: string) => {
    const found = participants.find((p) => String(p.codigo) === value);
    const codigoPromotor = found?.codigoPromotor ? String(found.codigoPromotor) : "0";
    const participe = found ? `${found.codigo} - ${found.nombre}` : "";
    const next = { ...registerForm, participe, codigoParticipe: value || "0", codigoPromotor };
    setRegisterForm(next);
    await loadAccountsByParticipantAndCurrency(next.codigoParticipe, next.moneda);
  };

  const handleFundChange = async (value: string) => {
    const fondo = funds.find((f) => String(f.codigo) === value);
    const moneda = String(fondo?.moneda ?? registerForm.moneda);
    const next = {
      ...registerForm,
      codigoFondo: value || "0",
      moneda,
      codigoParticipe: "0",
      participe: "",
      codigoPromotor: "0",
    };

    setRegisterForm(next);
    setAccountsInFile([]);
  };

const handleAccountInFileChange = (value: string) => {
    if (!value) return;
    const [bancoCC, bancoCodigo, moneda, bancoCCI] = value.split("#");
    setRegisterForm((prev) => ({
      ...prev,
      bancoCC,
      bancoCodigo,
      moneda: String(moneda).substring(1, 2),
      bancoCCI,
    }));
  };

const handleParticipantSearch = async (searchTerm: string) => {
    setParticipantSearchTerm(searchTerm);
    if (!userCode || !registerForm.codigoFondo) return;
    
    setLoadingParticipants(true);
    try {
      const list = await listParticipantsService(userCode, searchTerm, registerForm.codigoFondo);
      setParticipants(list ?? []);
    } catch {
      setParticipants([]);
    } finally {
      setLoadingParticipants(false);
    }
  };

  const handleFilterParticipantSearch = async (searchTerm: string) => {
    if (!userCode || !selectedFilterFund || selectedFilterFund === "0") return;
    
    setLoadingParticipants(true);
    try {
      const list = await listParticipantsService(userCode, searchTerm, selectedFilterFund);
      setParticipants(list ?? []);
    } catch {
      setParticipants([]);
    } finally {
      setLoadingParticipants(false);
    }
  };

  const saveRegister = async () => {
    let errors: string[] = [];

    if (Number(registerForm.codigoParticipe) <= 0) errors.push("Partícipe no seleccionado");
    if (Number(registerForm.codigoFondo) <= 0) errors.push("Fondo mutuo no seleccionado");
    if (Number(registerForm.tipoRescate) <= 0) errors.push("Tipo de rescate no seleccionado");
    if (Number(registerForm.tipoRescate) > 1 && Number(registerForm.cantidad) <= 0) errors.push("Cantidad debe ser mayor a cero");
    if (!registerForm.bancoCC) errors.push("Número de cuenta es requerido");
    if (Number(registerForm.bancoCodigo) <= 0) errors.push("Banco no seleccionado");
    if (Number(registerForm.moneda) <= 0) errors.push("Moneda no seleccionada");
    if (!registerForm.fechaEjecucion) errors.push("Fecha de ejecución requerida");
    if (!validateCCI(registerForm.bancoCCI, registerForm.bancoCodigo)) errors.push("CCI inválido o no corresponde al banco");

    if (errors.length > 0) {
      toast.error(errors[0]);
      return;
    }

    try {
      await saveRescueService({
        codigoRescate: registerForm.codigoRescate,
        codigoParticipe: Number(registerForm.codigoParticipe),
        codigoFondo: Number(registerForm.codigoFondo),
        tipoRescate: Number(registerForm.tipoRescate),
        ctaBancaria: Number(registerForm.ctaBancaria),
        cantidad: Number(registerForm.tipoRescate) > 1 ? Number(registerForm.cantidad) : 0,
        bancoCC: registerForm.bancoCC,
        bancoCodigo: Number(registerForm.bancoCodigo),
        tipoCuenta: registerForm.tipoCuenta,
        moneda: Number(registerForm.moneda),
        bancoCCI: registerForm.bancoCCI,
        fechaEjecucion: registerForm.fechaEjecucion,
        usuarioRegistro: user,
      });
      toast.success("Solicitud de rescate guardada correctamente");
      setRegisterOpen(false);
      await loadRescues();
    } catch {
      toast.error("Ocurrió un error al guardar la solicitud");
    }
  };

  const updateStatus = async (codigoRescate: number, status: number, observation = "") => {
    try {
      await updateRescueStatusService({
        codigoRescate,
        estado: status,
        observaciones: observation,
        nombreUsuario: user,
      });
      toast.success("Solicitud actualizada correctamente");
      setReviewOpen(false);
      closeViewer();
      setShowViewerObservation(false);
      await loadRescues();
    } catch {
      toast.error("No se pudo actualizar el estado");
    }
  };

  const confirmCancelRequest = async (codigoRescate: number) => {
    const swalAsync = swal as unknown as (options: {
      title: string;
      text: string;
      icon: "warning" | "error" | "success" | "info";
      buttons: {
        cancel: string;
        confirm: string;
      };
      dangerMode: boolean;
    }) => Promise<boolean>;

    const shouldCancel = await swalAsync({
      title: "¿Está seguro que desea anular la solicitud de rescate?",
      text: "No será posible revertir esta operación.",
      icon: "warning",
      buttons: {
        cancel: "No, ¡Cancelar!",
        confirm: "Sí, ¡Anúlalo!",
      },
      dangerMode: true,
    });

    if (shouldCancel) {
      await updateStatus(codigoRescate, 5, "Ficha anulada");
    }
  };

  const openReview = async (codigoRescate: number) => {
    try {
      const response = await getRescueDetailService(codigoRescate);
      const payload = response?.data ?? response;

      setReviewData({
        fondo: payload?.rescate?.nombreFondo ?? payload?.rescate?.fondo ?? "",
        tipoCliente: payload?.participe?.tipoCliente ?? 0,
        codigoParticipe: payload?.participe?.codigoParticipe ?? 0,
        participeDescripcion: payload?.participe?.descripcion ?? payload?.participe?.participieNombre ?? "",
        listaMancomunados: payload?.participe?.listaMancomunados ?? [],
        personaJuridica: payload?.participe?.personaJuridica ?? { listaApoderados: [] },
        tipoRescate: payload?.rescate?.tipoRescate ?? 0,
        tipoRescateNombre: payload?.rescate?.tipoRescateNombre ?? "",
        cantidad: Number(payload?.rescate?.cantidad ?? 0),
        bancoCC: payload?.rescate?.bancoCC ?? "",
        bancoNombre: payload?.rescate?.bancoNombre ?? "",
        tipoCuenta: payload?.rescate?.tipoCuenta ?? "",
        moneda: Number(payload?.rescate?.moneda ?? 1),
        monedaNombre: payload?.rescate?.monedaNombre ?? "",
        bancoCCI: payload?.rescate?.bancoCCI ?? "",
        fechaEjecucion: payload?.rescate?.fechaEjecucion ?? "",
        estado1: Number(payload?.rescate?.estado1 ?? 0),
        estado1Nombre: payload?.rescate?.estado1Nombre ?? "",
        estado2: Number(payload?.rescate?.estado2 ?? 0),
        estado2Nombre: payload?.rescate?.estado2Nombre ?? "",
        estado3: Number(payload?.rescate?.estado3 ?? 0),
        estado3Nombre: payload?.rescate?.estado3Nombre ?? "",
        observaciones: payload?.rescate?.observaciones ?? "",
      });
      setReviewCode(codigoRescate);
      setReviewObservation("");
      setReviewOpen(true);
    } catch {
      toast.error("No se pudo abrir la revisión");
    }
  };

  const clearViewerBlobUrl = () => {
    if (viewerBlobUrlRef.current) {
      URL.revokeObjectURL(viewerBlobUrlRef.current);
      viewerBlobUrlRef.current = null;
    }
  };

  const closeViewer = () => {
    setViewerOpen(false);
    clearViewerBlobUrl();
  };

  const openViewer = async (row: IRescueRow) => {
    const extension = row.exts01 ?? "pdf";

    setLoading(true);
    try {
      clearViewerBlobUrl();

      const response = await downloadSignedRescueService(row.codigoRescate, extension);
      const blobUrl = URL.createObjectURL(response.data);
      viewerBlobUrlRef.current = blobUrl;

      setViewerData({
        codigo: row.codigoRescate,
        url: blobUrl,
        ext: extension,
        estado2: row.estado2,
        estado3: row.estado3,
        documentoFlag: row.documentoFlag,
      });
      setViewerObservation("");
      setShowViewerObservation(false);
      setViewerOpen(true);
    } catch {
      toast.error("No se pudo visualizar el documento");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    return () => {
      clearViewerBlobUrl();
    };
  }, []);

  const doGeneratePdf = async (codigoRescate: number) => {
    try {
      const response = await generateRescuePdfService(codigoRescate);
      await downloadFile(response.data, `Rescate_${codigoRescate}.pdf`);
      toast.success("PDF generado correctamente");
    } catch {
      toast.error("No se pudo generar el PDF");
    }
  };

  const doDownloadSigned = async (codigoRescate: number, extension = "pdf") => {
    try {
      const response = await downloadSignedRescueService(codigoRescate, extension);
      await downloadFile(response.data, `RescateFirmado_${codigoRescate}.${extension}`);
      toast.success("Documento descargado");
    } catch {
      toast.error("No se pudo descargar el documento");
    }
  };

  const doUploadSigned = async () => {
    if (!uploadFile || uploadCode <= 0) {
      toast.error("Debe seleccionar un archivo");
      return;
    }

    const extension = uploadFile.name.split(".").pop() ?? "pdf";

    try {
      await uploadSignedRescueService({
        codigoRescate: uploadCode,
        nombreUsuario: user,
        file: uploadFile,
        extension,
      });
      toast.success("Documento cargado correctamente");
      setUploadOpen(false);
      setUploadFile(null);
      await loadRescues();
    } catch {
      toast.error("No se pudo cargar el documento");
    }
  };

  return (
    <div className='flex flex-col gap-5'>
      <form onSubmit={handleFilterSubmit(handleSearchSubmit)}>
<RedemptionsFilters
          control={filterControl}
          participantOptions={filterParticipantsList}
          filterStateOptions={filterStateOptions}
          filterFundOptions={filterFundOptions}
          loadingParticipants={isFetchingFilterParticipants}
          canCreate={canCreate}
          onCreateRequest={() => openRegister(0)}
          onReset={() => resetFilters({
            participant: "",
            status: "",
            fund: "",
            executionDate: "",
            registerDate: today,
          })}
          onParticipantSearch={setFilterParticipantSearch}
        />
      </form>

      <RedemptionsTable
        rescues={rescues}
        loading={loading}
        canCreate={canCreate}
        canFuncionarioOrLegal={hasAccess(PROFILE_FUNCIONARIO) || hasAccess(PROFILE_LEGAL)}
        onOpenRegister={openRegister}
        onUpdateStatus={updateStatus}
        onConfirmCancel={confirmCancelRequest}
        onOpenReview={openReview}
        onGeneratePdf={doGeneratePdf}
        onDownloadSigned={doDownloadSigned}
        onOpenUpload={(codigoRescate) => {
          setUploadCode(codigoRescate);
          setUploadFile(null);
          setUploadOpen(true);
        }}
        onOpenViewer={openViewer}
      />

      {!loading && rescues.length > 0 && (
        <div className='flex justify-between'>
          <TotalElementSelect
            totalElement={totalElements}
            setUrlParams={updateUrlParams}
            size={urlParams.size}
            lastOpntion={totalElements}
          />
          <PaginationTable
            totalPages={totalPages}
            setUrlParams={updateUrlParams}
            pageParams={urlParams.page}
          />
        </div>
      )}

<RegisterRescueModal
        open={registerOpen}
        registerForm={registerForm}
        participantOptions={registerParticipantsList}
        registerFundOptions={registerFundOptions}
        registerPromoterOptions={registerPromoterOptions}
        rescueTypeOptions={RESCUE_TYPE_OPTIONS}
        accountTypeOptions={ACCOUNT_TYPE_OPTIONS}
        accountFileOptions={accountFileOptions}
        bankOptions={bankOptions}
        currencyOptions={CURRENCY_OPTIONS}
        today={today}
        onClose={() => {
          setRegisterOpen(false);
          setRegisterModalOpen(false);
        }}
        onSave={saveRegister}
        onParticipantChange={handleParticipantChange}
        onFundChange={handleFundChange}
        onAccountInFileChange={handleAccountInFileChange}
        onChangeField={handleRegisterFieldChange}
        onParticipantSearch={setRegisterParticipantSearch}
        loadingParticipants={isFetchingRegisterParticipants}
      />

      <ReviewRescueModal
        open={reviewOpen}
        reviewCode={reviewCode}
        reviewData={reviewData}
        reviewObservation={reviewObservation}
        canOperate={hasAccess(PROFILE_OPERACIONES)}
        onClose={() => setReviewOpen(false)}
        onChangeObservation={setReviewObservation}
        onUpdateStatus={updateStatus}
      />

      <UploadSignedRescueModal
        open={uploadOpen}
        uploadCode={uploadCode}
        onClose={() => setUploadOpen(false)}
        onFileChange={setUploadFile}
        onSave={doUploadSigned}
      />

      <ViewerRescueModal
        open={viewerOpen}
        viewerData={viewerData}
        viewerObservation={viewerObservation}
        showViewerObservation={showViewerObservation}
        canLegal={hasAccess(PROFILE_LEGAL)}
        onClose={closeViewer}
        onSetObservationVisible={setShowViewerObservation}
        onChangeObservation={setViewerObservation}
        onUpdateStatus={updateStatus}
      />

    </div>
  );
};
