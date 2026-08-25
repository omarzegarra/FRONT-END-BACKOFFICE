import { CustomSearchInput } from "../../../../../atoms/CustomSearchInput/CustomSearchInput";
import { useRedemptionCalculator } from "./useRedemptionCalculator";
import { CustomInput } from "../../../../../atoms/CustomInput/CustomInput";
import { OPERATION_TYPE_OPTIONS } from "../../../const";

export const Calculator = () => {
    const {
        control,
        handleSubmit,
        onReset,
        setSearchParticipant,
        participantsList,
        isFetchingParticipants,
        investmentFundList,
        isFetchingInvesmentFundList,
        isQuotasFocused,
        quotasExceeded,
        netAmountExceeded,
        onQuotasFocus,
        onQuotasBlur,
        onNetAmountBlur,
        maxQuotasAvailable,
        maxNetAmountAvailable,
        isCalculated,
        incomeTaxRate,
        isTotalOperation,
        quotasDisabled,
        netAmountDisabled,
        operationTypeDisabled,
        calculateDisabled,
        selectedFundCode,
    } = useRedemptionCalculator();
    return (
        <>
            <form onSubmit={handleSubmit} className='w-full space-y-8'>
                <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4 px-[15px] py-4 lg:px-[26px] bg-white rounded-[10px] w-full'>
                    <CustomSearchInput
                        name='investmentFund'
                        label='Fondos Mutuos'
                        options={investmentFundList}
                        placeholder='Buscar fondos mutuos'
                        loading={isFetchingInvesmentFundList}
                        control={control}
                        width='100%'
                    />
                    <CustomSearchInput
                        name='participant'
                        label='Partícipe'
                        options={participantsList}
                        placeholder='Buscar partícipe'
                        loading={isFetchingParticipants}
                        onSearch={setSearchParticipant}
                        control={control}
                        width='100%'
                    />
                    <CustomSearchInput
                        name='operationType'
                        label='Tipo de operación'
                        options={OPERATION_TYPE_OPTIONS}
                        placeholder='Seleccionar un tipo de operación'
                        control={control}
                        width='100%'
                        listMaxHeight='auto'
                        disabled={operationTypeDisabled}
                    />
                </div>

                <div className="max-w-[920px] mx-auto border rounded-md text-black p-6 space-y-4">
                    {/* Subtítulo Simulador de Rescates */}
                    <div className="flex items-center gap-3 mb-2">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="3" y="2" width="18" height="20" rx="2" stroke="#14205B" strokeWidth="1.8" fill="#E4EDFF" />
                            <rect x="5" y="4" width="14" height="5" rx="1" fill="#14205B" />
                            <rect x="5.5" y="11.5" width="3" height="2" rx="0.5" fill="#14205B" />
                            <rect x="10.5" y="11.5" width="3" height="2" rx="0.5" fill="#14205B" />
                            <rect x="15.5" y="11.5" width="3" height="2" rx="0.5" fill="#14205B" />
                            <rect x="5.5" y="15.5" width="3" height="2" rx="0.5" fill="#14205B" />
                            <rect x="10.5" y="15.5" width="3" height="2" rx="0.5" fill="#14205B" />
                            <rect x="15.5" y="15.5" width="3" height="2" rx="0.5" fill="#777EA0" />
                            <rect x="5.5" y="19" width="3" height="2" rx="0.5" fill="#14205B" />
                            <rect x="10.5" y="19" width="3" height="2" rx="0.5" fill="#14205B" />
                            <rect x="15.5" y="19" width="3" height="2" rx="0.5" fill="#777EA0" />
                        </svg>
                        <h2 className="text-[18px] font-medium text-blue-400 tracking-wide">
                            Simulador de Rescates
                        </h2>
                    </div>

                    <div className="w-full grid grid-cols-3 gap-x-4 gap-y-4">
                        {/* Fila 1: Número de cuotas, Valor cuota, Importe bruto */}
                        <div onFocus={onQuotasFocus}>
                            <CustomInput
                                control={control}
                                name="quotasAmount"
                                label="Número de cuotas"
                                backgroundColor={quotasExceeded ? "#FEE2E2" : "#F3F3FA"}
                                width='100%'
                                type="number"
                                maxDecimals={4}
                                onBlur={onQuotasBlur}
                                errorMessage={quotasExceeded ? `Valor no válido (límite: ${maxQuotasAvailable})` : undefined}
                                hasValidation={quotasExceeded}
                                disabled={quotasDisabled}
                            />
                            {isTotalOperation ? (
                                <p className="text-[11px] text-red-500 mt-1">
                                    * Usted esta realizando un rescate total de cuotas
                                </p>
                            ) : (
                                maxQuotasAvailable > 0 && (
                                    <p className="text-[11px] text-gray-500 mt-1">
                                        * monto de cuotas disponible para el cliente {maxQuotasAvailable}
                                    </p>
                                )
                            )}
                        </div>
                        <CustomInput
                            control={control}
                            name="quotaValue"
                            label="Valor cuota"
                            backgroundColor="#F3F3FA"
                            width='100%'
                            type="number"
                            disabled
                            maxDecimals={4}
                        />
                        <CustomInput
                            control={control}
                            name="grossAmount"
                            label="Importe bruto"
                            backgroundColor="#F3F3FA"
                            width='100%'
                            disabled
                            type="number"
                        />

                        {/* Fila 2: vacío, vacío, comisión rescate */}
                        <div />
                        <div />
                        <CustomInput
                            control={control}
                            name="redemptionFee"
                            label="Comisión rescate"
                            backgroundColor="#F3F3FA"
                            width='100%'
                            type="number"
                            disabled
                        />

                        {/* Fila 3: vacío, costo promedio, impuesto */}
                        <div />
                        <div>
                            <CustomInput
                                control={control}
                                name="averageCost"
                                label="Costo promedio"
                                backgroundColor="#F3F3FA"
                                width='100%'
                                type="number"
                                maxDecimals={4}
                                disabled
                            />
                            {isCalculated && incomeTaxRate > 0 && (
                                <p className="text-[11px] text-gray-500 mt-1">
                                    * Impuesto a la renta {incomeTaxRate}%
                                </p>
                            )}
                        </div>
                        <CustomInput
                            control={control}
                            name="incomeTax"
                            label="Impuesto"
                            backgroundColor="#F3F3FA"
                            width='100%'
                            type="number"
                            disabled
                        />

                        {/* Fila 4: vacío, vacío, importe neto */}
                        <div />
                        <div />
                        <div>
                            <CustomInput
                                control={control}
                                name="netAmount"
                                label="Importe neto"
                                backgroundColor={netAmountExceeded ? "#FEE2E2" : "#F3F3FA"}
                                width='100%'
                                type="number"
                                onBlur={onNetAmountBlur}
                                errorMessage={netAmountExceeded ? `Valor no válido (límite: ${maxNetAmountAvailable.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })})` : undefined}
                                hasValidation={netAmountExceeded}
                                disabled={netAmountDisabled}
                            />
                            {netAmountExceeded && maxNetAmountAvailable > 0 && (
                                <p className="text-[11px] text-red-500 mt-1">
                                    * Tu límite de importe disponible será: {maxNetAmountAvailable.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Botones */}
                    <div className="flex items-center justify-center gap-4 pt-2">
                        <button
                            type="button"
                            onClick={onReset}
                            className="flex items-center gap-2 h-[44px] px-6 rounded-[8px] border-2 border-blue-400 bg-white text-blue-400 font-medium text-[15px] tracking-wide hover:bg-blue-400/5 active:scale-95 active:opacity-80 transition-all duration-150"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M17.65 6.35A7.96 7.96 0 0 0 12 4C7.58 4 4.01 7.58 4.01 12S7.58 20 12 20c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18a6 6 0 1 1 0-12c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" fill="#14205B"/>
                            </svg>
                            Reiniciar
                        </button>
                        <button
                            type="submit"
                            disabled={calculateDisabled}
                            className="flex items-center gap-2 h-[44px] px-6 rounded-[8px] bg-blue-400 text-white font-medium text-[15px] tracking-wide hover:bg-blue-400/90 active:scale-95 active:opacity-80 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:bg-blue-400"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-1 4h-3V5h3v2zM9 5h3v2H9V5zM5 5h2v2H5V5zm0 4h14v10H5V9zm2 3h3v2H7v-2zm5 0h3v2h-3v-2zm-5 4h3v2H7v-2zm5 0h3v2h-3v-2z" fill="white"/>
                            </svg>
                            Calcular
                        </button>
                    </div>
                </div>
            </form>
        </>
    )
}
