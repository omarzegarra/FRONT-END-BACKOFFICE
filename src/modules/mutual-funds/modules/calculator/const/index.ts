import { CalculatorFormSchema } from "../schema/calculator.schema";

export const OPERATION_TYPE = {
    NET_AMOUNT: 'NET_AMOUNT',
    TOTAL: 'TOTAL',
    PARTIAL: 'PARTIAL',
} as const;

export const OPERATION_TYPE_OPTIONS = [
    { value: OPERATION_TYPE.NET_AMOUNT, label: 'Cálculo por importe Neto' },
    { value: OPERATION_TYPE.TOTAL, label: 'Cálculo por cuotas - Rescate Total' },
    { value: OPERATION_TYPE.PARTIAL, label: 'Cálculo por cuotas - Rescate Parcial' },
];

export const DEFAULT_VALUES_REDEMPTION_CALCULATOR: CalculatorFormSchema = {
    participant: null,
    investmentFund: null,
    operationType: '',
    quotasAmount: 0,
    quotaValue: 0,
    grossAmount: 0,
    redemptionFee: 0,
    incomeTax: 0,
    averageCost: 0,
    netAmount: 0,
};
