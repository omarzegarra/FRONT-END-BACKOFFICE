import { SincronizacionStep } from "../../interface/sincronizacion.interface";

const STEPS = [
  { key: "extraccion", label: "Extracción",  number: 1 },
  { key: "analisis",   label: "Análisis",    number: 2 },
  { key: "decisiones", label: "Decisiones",  number: 3 },
  { key: "migracion",  label: "Migración",   number: 4 },
] as const;

type StepKey = typeof STEPS[number]["key"];

const getStepStatus = (currentStep: SincronizacionStep, stepKey: StepKey) => {
  const completedMap: Record<StepKey, SincronizacionStep[]> = {
    extraccion: ["extraccion_completada", "analisis", "decisiones", "migracion", "completado"],
    analisis:   ["decisiones", "migracion", "completado"],
    decisiones: ["migracion", "completado"],
    migracion:  ["completado"],
  };

  const activeMap: Record<StepKey, SincronizacionStep[]> = {
    extraccion: ["extraccion"],
    analisis:   ["analisis"],
    decisiones: ["decisiones"],
    migracion:  ["migracion"],
  };

  if (completedMap[stepKey].includes(currentStep)) return "completed";
  if (activeMap[stepKey].includes(currentStep)) return "active";
  return "pending";
};

const CheckIcon = () => (
  <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
    <path d="M1 5L5 9L13 1" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

interface StepCardsProps {
  step: SincronizacionStep;
}

export const StepCards = ({ step }: StepCardsProps) => {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0 }}>
      {STEPS.map((s, index) => {
        const status = getStepStatus(step, s.key);
        const isLast = index === STEPS.length - 1;
        const lineCompleted = getStepStatus(step, s.key) === "completed";

        return (
          <div key={s.key} style={{ display: "flex", alignItems: "center" }}>
            {/* Círculo */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div
                style={{
                  width:           status === "active" ? 44 : 34,
                  height:          status === "active" ? 44 : 34,
                  borderRadius:    "50%",
                  backgroundColor: status === "completed" ? "#66BB6A" : status === "active" ? "#36447E" : "#E0E0E0",
                  display:         "flex",
                  alignItems:      "center",
                  justifyContent:  "center",
                  flexShrink:      0,
                  transition:      "all 0.2s",
                }}
              >
                {status === "completed" ? (
                  <CheckIcon />
                ) : (
                  <span style={{ color: status === "active" ? "#FFFFFF" : "#9E9E9E", fontWeight: 700, fontSize: status === "active" ? 16 : 14 }}>
                    {s.number}
                  </span>
                )}
              </div>
              <span style={{ fontSize: 12, fontWeight: 500, color: status === "active" ? "#36447E" : status === "completed" ? "#66BB6A" : "#9E9E9E" }}>
                {s.label}
              </span>
            </div>

            {/* Línea conectora */}
            {!isLast && (
              <div
                style={{
                  width:           60,
                  height:          2,
                  backgroundColor: lineCompleted ? "#66BB6A" : "#E0E0E0",
                  marginBottom:    20,
                  flexShrink:      0,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};