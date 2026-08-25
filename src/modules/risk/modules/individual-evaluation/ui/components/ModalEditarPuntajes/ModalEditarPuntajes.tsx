import { useState, useMemo, useId } from "react";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { ClientReportScore } from "../../../interface/response/process-client.interface";
import { QuantitativeScore } from "../QuantitativeScore";

interface ModalEditarPuntajesProps {
  open: boolean;
  onClose: () => void;
  currentData: ClientReportScore;
  onSave: (
    qualitative: number,
    quantitative: number,
    scoring: string,
    comment: string
  ) => void;
}

type ScoringGrade = "A+" | "A" | "A-" | "B+" | "B" | "B-" | "C+" | "C" | "C-" | "D+" | "D" | "D-";

const calculateScoring = (total: number): ScoringGrade => {
  if (total >= 95) return "A+";
  if (total >= 90) return "A";
  if (total >= 85) return "A-";
  if (total >= 80) return "B+";
  if (total >= 75) return "B";
  if (total >= 70) return "B-";
  if (total >= 65) return "C+";
  if (total >= 60) return "C";
  if (total >= 55) return "C-";
  if (total >= 50) return "D+";
  if (total >= 45) return "D";
  return "D-";
};

const getScoringConfig = (scoring: ScoringGrade) => {
  const configs: Record<ScoringGrade, { bg: string; border: string; text: string; badge: string; label: string; emoji: string }> = {
    "A+": { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", badge: "bg-emerald-500 text-white", label: "Excelente", emoji: "🏆" },
    "A":  { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", badge: "bg-emerald-500 text-white", label: "Excelente", emoji: "🏆" },
    "A-": { bg: "bg-green-50", border: "border-green-200", text: "text-green-700", badge: "bg-green-500 text-white", label: "Muy Bueno", emoji: "✅" },
    "B+": { bg: "bg-lime-50", border: "border-lime-200", text: "text-lime-700", badge: "bg-lime-500 text-white", label: "Bueno", emoji: "👍" },
    "B":  { bg: "bg-lime-50", border: "border-lime-200", text: "text-lime-700", badge: "bg-lime-500 text-white", label: "Bueno", emoji: "👍" },
    "B-": { bg: "bg-yellow-50", border: "border-yellow-200", text: "text-yellow-700", badge: "bg-yellow-500 text-white", label: "Aceptable", emoji: "🙂" },
    "C+": { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", badge: "bg-amber-500 text-white", label: "Regular", emoji: "😐" },
    "C":  { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", badge: "bg-amber-500 text-white", label: "Regular", emoji: "😐" },
    "C-": { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700", badge: "bg-orange-500 text-white", label: "Por Mejorar", emoji: "⚠️" },
    "D+": { bg: "bg-red-50", border: "border-red-200", text: "text-red-700", badge: "bg-red-500 text-white", label: "Deficiente", emoji: "📉" },
    "D":  { bg: "bg-red-50", border: "border-red-200", text: "text-red-700", badge: "bg-red-500 text-white", label: "Deficiente", emoji: "📉" },
    "D-": { bg: "bg-rose-50", border: "border-rose-200", text: "text-rose-700", badge: "bg-rose-600 text-white", label: "Crítico", emoji: "🔴" },
  };
  return configs[scoring];
};

const ScoreBar = ({ value, color }: { value: number; color: string }) => (
  <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
    <div
      className={`h-full rounded-full transition-all duration-500 ${color}`}
      style={{ width: `${Math.min(value, 100)}%` }}
    />
  </div>
);

export const ModalEditarPuntajes = ({
  open,
  onClose,
  currentData,
  onSave,
}: ModalEditarPuntajesProps) => {
  const id = useId();
  const [step, setStep] = useState<"question" | "form" | "auto">("question");
  const [qualitativeScore, setQualitativeScore] = useState(currentData.qualitativeScore);
  const [quantitativeScore, setQuantitativeScore] = useState(currentData.quantitativeScore);
  const [comment, setComment] = useState("");

  const totalScore = qualitativeScore + quantitativeScore;
  const scoring = useMemo(() => calculateScoring(totalScore), [totalScore]);
  const config = useMemo(() => getScoringConfig(scoring), [scoring]);

  const isValid =
    qualitativeScore >= 0 &&
    qualitativeScore <= 100 &&
    quantitativeScore >= 0 &&
    quantitativeScore <= 100 &&
    totalScore <= 100;

  const handleClose = () => {
    setStep("question");
    setQualitativeScore(currentData.qualitativeScore);
    setQuantitativeScore(currentData.quantitativeScore);
    setComment("");
    onClose();
  };

  const handleSave = () => {
    if (!isValid) return;
    onSave(qualitativeScore, quantitativeScore, scoring, comment);
    handleClose();
  };

  const qualitativeId = `${id}-qualitative`;
  const quantitativeId = `${id}-quantitative`;
  const commentId = `${id}-comment`;

  return (
    <CustomModal open={open} onClose={handleClose} width="480px">
      <div className="flex flex-col overflow-hidden rounded-xl">

        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 text-center tracking-tight">
            Editar Puntajes
          </h2>
        </div>

        <div className="p-6 flex flex-col gap-5">

          {/* STEP: Question */}
          {step === "question" && (
            <div className="flex flex-col gap-6 items-center py-2">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-2xl">
                📋
              </div>
              <div className="text-center">
                <p className="text-gray-800 font-medium text-base">¿Desea mantener los valores actuales?</p>
                <p className="text-gray-500 text-sm mt-1">
                  Puntaje actual: <span className="font-semibold text-gray-700">{currentData.qualitativeScore + currentData.quantitativeScore} pts</span>
                </p>
              </div>
              <div className="flex gap-3 w-full">
                <button
                  type="button"
                  className="flex-1 px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-xl transition-all hover:bg-blue-700 active:scale-95 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
                  onClick={() => setStep("form")}
                >
                  Sí, editar manualmente
                </button>
                <button
                  type="button"
                  className="flex-1 px-5 py-2.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-xl transition-all hover:bg-gray-200 active:scale-95 focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2"
                  onClick={() => setStep("auto")}
                >
                  No, automático
                </button>
              </div>
            </div>
          )}

          {/* STEP: Auto */}
          {step === "auto" && (
            <div className="flex flex-col gap-5 items-center py-2">
              <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-2xl">
                🤖
              </div>
              <div className="text-center">
                <p className="text-gray-800 font-medium text-base">Modo automático activado</p>
                <p className="text-gray-500 text-sm mt-1">
                  Las calificaciones se tomarán automáticamente del sistema.
                </p>
              </div>
              <button
                type="button"
                className="w-full px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-xl transition-all hover:bg-blue-700 active:scale-95 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
                onClick={handleClose}
              >
                Entendido, cerrar
              </button>
            </div>
          )}

          {/* STEP: Form */}
          {step === "form" && (
            <div className="flex flex-col gap-4">

              {/* Score Card — dynamic color */}
              <div
                className={`rounded-2xl border p-4 transition-colors duration-500 ${config.bg} ${config.border}`}
              >
                <div className="flex items-center gap-4">
                  {/* Badge */}
                  <div className={`rounded-xl text-2xl font-bold w-16 h-16 flex flex-col items-center justify-center shrink-0 tabular-nums shadow-sm ${config.badge}`}>
                    <span className="leading-none">{scoring}</span>
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className={`flex items-center gap-1.5 mb-2`}>
                      <span className="text-base">{config.emoji}</span>
                      <span className={`text-sm font-semibold ${config.text}`}>{config.label}</span>
                      <span className={`ml-auto text-sm font-bold tabular-nums ${config.text}`}>{totalScore} / 100</span>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div>
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>Cuantitativo</span>
                          <span className="font-medium tabular-nums">{quantitativeScore}</span>
                        </div>
                        <ScoreBar value={quantitativeScore} color="bg-blue-500" />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>Cualitativo</span>
                          <span className="font-medium tabular-nums">{qualitativeScore}</span>
                        </div>
                        <ScoreBar value={qualitativeScore} color="bg-violet-500" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inputs */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={qualitativeId} className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                    Cualitativo
                  </label>
                  <div className="relative">
                    <input
                      id={qualitativeId}
                      name="qualitativeScore"
                      type="number"
                      inputMode="numeric"
                      autoComplete="off"
                      min={0}
                      max={100}
                      value={qualitativeScore}
                      onChange={(e) => setQualitativeScore(Number(e.target.value))}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-gray-800 text-sm bg-white transition-colors focus:border-violet-400 focus:ring-1 focus:ring-violet-300 outline-none pr-10"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 pointer-events-none">pts</span>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor={quantitativeId} className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                    Cuantitativo
                  </label>
                  <div className="relative">
                    <input
                      id={quantitativeId}
                      name="quantitativeScore"
                      type="number"
                      inputMode="numeric"
                      autoComplete="off"
                      min={0}
                      max={100}
                      value={quantitativeScore}
                      onChange={(e) => setQuantitativeScore(Number(e.target.value))}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-gray-800 text-sm bg-white transition-colors focus:border-blue-400 focus:ring-1 focus:ring-blue-300 outline-none pr-10"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 pointer-events-none">pts</span>
                  </div>
                </div>
              </div>

              {/* Validation error */}
              {!isValid && (
                <div
                  role="alert"
                  aria-live="polite"
                  className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm px-3 py-2.5 rounded-xl"
                >
                  <span>⚠️</span>
                  <span>Cada puntaje debe ser entre 0 y 100, y la suma no debe superar 100.</span>
                </div>
              )}

              {/* Comment */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor={commentId} className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                  Comentario <span className="normal-case text-gray-400 font-normal">(opcional)</span>
                </label>
                <textarea
                  id={commentId}
                  name="comment"
                  autoComplete="off"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Agregar una observación sobre este puntaje..."
                  rows={3}
                  className="border border-gray-200 rounded-xl px-3 py-2.5 text-gray-800 text-sm bg-white transition-colors focus:border-blue-400 focus:ring-1 focus:ring-blue-300 outline-none resize-none placeholder:text-gray-400"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  className="px-5 py-2.5 bg-gray-100 text-gray-600 text-sm font-medium rounded-xl transition-all hover:bg-gray-200 active:scale-95"
                  onClick={handleClose}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  disabled={!isValid}
                  className="flex-1 px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-xl transition-all hover:bg-blue-700 active:scale-95 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100"
                  onClick={handleSave}
                >
                  Guardar cambios
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </CustomModal>
  );
};