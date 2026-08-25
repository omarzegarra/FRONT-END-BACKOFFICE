"use client";

import { useAssetManagementDashboard } from "./useAssetManagementDashboard";
import { CustomMultiSelect } from "@ui/Atoms/CustomMultiSelect/CustomMultiSelect";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { ESTADO_OPTIONS, TIPO_ACTIVO_OPTIONS, TIPO_DOCUMENTO_OPTIONS } from "../const/select.const";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { DownloadArrowIcon, SearchIcon } from "@global/icons";
import { KpiCard } from "./KpiCard/KpiCard";
import { StatusDonutChart } from "./StatusDonutChart/StatusDonutChart";
import { TypeBreakdownCard } from "./TypeBreakdownCard/TypeBreakdownCard";
import { AssetManagementDashboardTable } from "./AssetManagementTable/AssetManagementDashboardTable";
import { Skeleton } from "@mui/material";

export const AssetManagementDashboard = () => {

    const {
        control,
        handleClean,
        companiesList,
        isFetchingCompanies,
        summaryData,
        isFetchingSummary,
        statsData,
        isFetchingStats,
        hasSearched,
        download, 
        isDownloading
    } = useAssetManagementDashboard();

    return (
        <div className="mt-4 space-y-4">
            <div className="bg-white rounded-[10px] px-5 py-4 space-y-3">
                <div className="flex gap-3 w-full">
                    <div className="flex-1 min-w-0">
                        <CustomMultiSelect
                            name="patrimonio"
                            control={control}
                            width="100%"
                            label="Patrimonio"
                            options={companiesList}
                            allOptionLabel="Todos los patrimonios"
                            loading={isFetchingCompanies}
                            placeholder="Digite nombre de la empresa"
                            onChange={(values) => console.log(values)}
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <CustomSelectForms
                            name="tipoDocumento"
                            control={control}
                            options={TIPO_DOCUMENTO_OPTIONS}
                            label="Tipo de documento"
                            width="100%"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <CustomSelectForms
                            name="tipoActivo"
                            control={control}
                            options={TIPO_ACTIVO_OPTIONS}
                            label="Tipo de activo"
                            width="100%"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <CustomSelectForms
                            name="estado"
                            control={control}
                            options={ESTADO_OPTIONS}
                            label="Estado"
                            width="100%"
                        />
                    </div>
                </div>
                <form
                    className="w-full px-4 py-6 flex flex-col md:flex-row items-end gap-4 rounded-b-xl">
                    <div className="w-full md:flex-1 min-w-0">
                        <CustomInput
                            name="assetSearch"
                            label="Buscar activo"
                            variant="secondary"
                            control={control}
                            width="100%"
                            placeholder="Buscar..."
                        />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <button
                            className="w-full lg:w-[200px] h-12 btn-white-blue"
                            type="button"
                            onClick={handleClean}>
                            Limpiar
                        </button>
                        <button
                            className="w-full lg:w-[200px] h-12 btn-blue"
                            type="button"           // ← cambiar de submit a button
                            onClick={download}
                            disabled={isDownloading}
                        >
                            <DownloadArrowIcon className="text-white text-[17px]" />
                            <span className="block">{isDownloading ? "Generando..." : "Exportar"}</span>
                        </button>
                    </div>
                </form>
            </div>

            {!hasSearched && (
                <div className='w-full flex flex-col items-center justify-center bg-white text-blue-600 min-h-[500px] gap-4 rounded-lg px-4'>
                    <div className='bg-blue-100 p-4 rounded-full'>
                        <SearchIcon fill='#14205B' />
                    </div>

                    <div className='space-y-2 text-center'>
                        <h2 className='text-2xl lg:text-3xl font-medium'>
                            Empieza tu búsqueda de empresa
                        </h2>
                        <p className='text-sm lg:text-base'>
                            Usa el filtro de empresa y presiona buscar para ver los activos registrados.
                        </p>
                    </div>
              </div>
            )}
            
            { hasSearched && (
                <>
                    <div className="grid grid-cols-4 gap-4">
                        { isFetchingSummary ? (
                            <>
                                <Skeleton variant="rectangular" height={120} className="rounded-[10px]" />
                                <Skeleton variant="rectangular" height={120} className="rounded-[10px]" />
                                <Skeleton variant="rectangular" height={120} className="rounded-[10px]" />
                                <Skeleton variant="rectangular" height={120} className="rounded-[10px]" />
                            </>
                        ) : (
                            <>
                                <KpiCard
                                    label="TOTAL ACTIVOS"
                                    value={summaryData?.totalActivos ?? 0}
                                    sub={`${summaryData?.documentosEsperados ?? 0} documentos esperados`}
                                    color="#12ac59"
                                    progress={100}
                                />
                                <KpiCard
                                    label="TASACIONES VIGENTES"
                                    value={summaryData?.tasacionesVigentes ?? 0}
                                    sub={`${summaryData?.totalActivos? Math.round((summaryData.tasacionesVigentes / summaryData.totalActivos) * 100): 0}% del total`}
                                    color="#1164e7"
                                    progress={summaryData?.totalActivos? Math.round((summaryData.tasacionesVigentes / summaryData.totalActivos) * 100): 0}
                                />
                                <KpiCard
                                    label="CERTIFICACIONES VIGENTES"
                                    value={summaryData?.certificacionesVigentes ?? 0}
                                    sub={`${summaryData?.totalActivos? Math.round((summaryData.certificacionesVigentes / summaryData.totalActivos) * 100): 0}% del total`}
                                    color="#1164e7"
                                    progress={summaryData?.totalActivos? Math.round((summaryData.certificacionesVigentes / summaryData.totalActivos) * 100): 0}
                                />
                                <KpiCard
                                    label="PÓLIZAS VIGENTES"
                                    value={summaryData?.polizasVigentes ?? 0}
                                    sub={`${summaryData?.totalActivos? Math.round((summaryData.polizasVigentes / summaryData.totalActivos) * 100): 0}% del total`}
                                    color="#1164e7"
                                    progress={summaryData?.totalActivos? Math.round((summaryData.polizasVigentes / summaryData.totalActivos) * 100): 0}
                                />
                            </>
                        )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        { isFetchingStats ? (
                            <>
                                <Skeleton variant="rectangular" height={400} className="rounded-[10px]" />
                                <Skeleton variant="rectangular" height={400} className="rounded-[10px]" />
                            </>
                        ) : (
                            <>
                                <StatusDonutChart
                                    title="ESTADO GLOBAL"
                                    centerPercent={statsData?.global.pctVigente ?? 0}
                                    centerLabel="VIGENTES"
                                    data={[
                                        { label: "Vigente", value: statsData?.global.vigente ?? 0, percent: statsData?.global.pctVigente ?? 0, color: "#12ac59" },
                                        { label: "Próximo a vencer", value: statsData?.global.proximo ?? 0, percent: statsData?.global.pctProximo ?? 0, color: "#ffcd19" },
                                        { label: "Vencido", value: statsData?.global.vencido   ?? 0, percent: statsData?.global.pctVencido   ?? 0, color: "#ec0000" },
                                        { label: "Pendiente", value: statsData?.global.pendiente ?? 0, percent: statsData?.global.pctPendiente ?? 0, color: "#828181" },
                                    ]}
                                />
                                <TypeBreakdownCard
                                    rows={[
                                        {
                                            label: "Tasaciones",
                                            total: statsData?.tasaciones.total ?? 0,
                                            vigente: statsData?.tasaciones.vigente ?? 0,
                                            proximo: statsData?.tasaciones.proximo ?? 0,
                                            vencido: statsData?.tasaciones.vencido ?? 0,
                                            pendiente: statsData?.tasaciones.pendiente ?? 0,
                                        },
                                        {
                                            label: "Certificaciones",
                                            total: statsData?.certificaciones.total ?? 0,
                                            vigente: statsData?.certificaciones.vigente ?? 0,
                                            proximo: statsData?.certificaciones.proximo ?? 0,
                                            vencido: statsData?.certificaciones.vencido ?? 0,
                                            pendiente: statsData?.certificaciones.pendiente ?? 0,
                                        },
                                        {
                                            label: "Pólizas",
                                            total: statsData?.polizas.total ?? 0,
                                            vigente: statsData?.polizas.vigente ?? 0,
                                            proximo: statsData?.polizas.proximo ?? 0,
                                            vencido: statsData?.polizas.vencido ?? 0,
                                            pendiente: statsData?.polizas.pendiente ?? 0,
                                        },
                                    ]}
                                />
                            </>
                        )}
                    </div>
                    <AssetManagementDashboardTable/>
                </>
            )}
        </div>
    );
};