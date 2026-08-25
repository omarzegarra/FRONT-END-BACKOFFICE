import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalAmarres } from "./useModalAmarres";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { useState } from "react";
import { ModalCargaMasivaAmarres } from "../moda-carga-masiva-amarres/ModalCargaMasivaAmarres";

interface IModalAmarresProps {
    open?: boolean;
    onClose?: () => void;
}

export const ModalAmarres = ({ open, onClose }: IModalAmarresProps) => {
    const {
        amarres, 
        pagination, 
        isFetchingAmarres, 
        page, 
        setPage,
        openAsignacion, 
        selectedAmarre,
        handleOpenAsignacion, 
        handleCloseAsignacion,
        onSubmitAsignacion, 
        isGuardando,
        control, 
        cuentas6, 
        cuentas7,
        isFetchingCuentas6, 
        isFetchingCuentas7,
        setSearchCtaama, 
        setSearchCtarel,
        descargarExcel, 
        isDescargando,
        isCargando, 
        fileInputRef, 
        handleFileChange,
    } = useModalAmarres(open, onClose);

    const [cargaMasivaOpen, setCargaMasivaOpen] = useState(false);

    return (
        <>
            <CustomModal width="1200px" open={open} onClose={onClose}>
                <div className="flex flex-col gap-4">

                    {/* Header */}
                    <div className="flex items-center justify-between">
                        <h3 className="font-medium text-xl text-blue-400 lg:text-2xl">
                            Ver Amarres
                        </h3>
                        {/* Acciones carga masiva */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => descargarExcel()}
                                disabled={isDescargando}
                                style={{
                                    padding: '6px 14px',
                                    fontSize: '13px',
                                    borderRadius: '6px',
                                    border: '1px solid #3b82f6',
                                    color: '#3b82f6',
                                    background: 'white',
                                    cursor: isDescargando ? 'not-allowed' : 'pointer',
                                    opacity: isDescargando ? 0.6 : 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                }}
                            >
                                {isDescargando ? '⏳' : '⬇'} Descargar Formato
                            </button>
                            <button
                                onClick={() => setCargaMasivaOpen(true)}
                                disabled={isCargando}
                                style={{
                                    padding: '6px 14px',
                                    fontSize: '13px',
                                    borderRadius: '6px',
                                    border: 'none',
                                    color: 'white',
                                    background: isCargando ? '#93c5fd' : '#3b82f6',
                                    cursor: isCargando ? 'not-allowed' : 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                }}
                            >
                                {isCargando ? '⏳ Cargando...' : '⬆ Carga Masiva'}
                            </button>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".xlsx"
                                style={{ display: 'none' }}
                                onChange={handleFileChange}
                            />
                        </div>
                    </div>

                    {/* Tabla lado a lado */}
                    <div className="grid grid-cols-2 gap-4">

                        {/* Cuentas 9 */}
                        <div>
                            <div style={{
                                background: '#eff6ff',
                                color: '#3b82f6',
                                fontWeight: 600,
                                fontSize: '13px',
                                padding: '8px 12px',
                                borderRadius: '6px',
                                marginBottom: '8px',
                            }}>
                                Cuentas PGE2019
                            </div>
                            <div className="flex flex-col gap-1">
                                {isFetchingAmarres
                                    ? Array.from({ length: 8 }).map((_, i) => (
                                        <div key={i} style={{
                                            height: '36px',
                                            borderRadius: '6px',
                                            background: '#f3f4f6',
                                            animation: 'pulse 1.5s infinite',
                                        }} />
                                    ))
                                    : amarres.map((amarre) => (
                                        <div
                                            key={amarre.id}
                                            onClick={() => handleOpenAsignacion(amarre)}
                                            style={{
                                                fontSize: '13px',
                                                padding: '8px 12px',
                                                borderRadius: '6px',
                                                border: '1px solid #e5e7eb',
                                                cursor: 'pointer',
                                                fontWeight: 500,
                                                color: '#1e3a5f',
                                                transition: 'background 0.15s',
                                            }}
                                            onMouseEnter={e => (e.currentTarget.style.background = '#eff6ff')}
                                            onMouseLeave={e => (e.currentTarget.style.background = 'white')}
                                        >
                                            {amarre.ctactb || <span style={{ color: '#d1d5db' }}>—</span>}
                                        </div>
                                    ))
                                }
                            </div>
                        </div>

                        {/* Cuentas 6 y 7 */}
                        <div>
                            <div style={{
                                background: '#3b82f6',
                                color: 'white',
                                fontWeight: 600,
                                fontSize: '13px',
                                padding: '8px 12px',
                                borderRadius: '6px',
                                marginBottom: '8px',
                            }}>
                                Cuentas Amarre
                            </div>
                            <div className="flex flex-col gap-1">
                                {isFetchingAmarres
                                    ? Array.from({ length: 8 }).map((_, i) => (
                                        <div key={i} style={{
                                            height: '36px',
                                            borderRadius: '6px',
                                            background: '#f3f4f6',
                                        }} />
                                    ))
                                    : amarres.map((amarre) => (
                                        <div
                                            key={amarre.id}
                                            style={{
                                                fontSize: '13px',
                                                padding: '8px 12px',
                                                borderRadius: '6px',
                                                border: '1px solid #e5e7eb',
                                                display: 'flex',
                                                gap: '16px',
                                            }}
                                        >
                                            <span>
                                                <span style={{ color: '#6b7280', fontSize: '12px' }}>Amarre 1: </span>
                                                {amarre.ctaama
                                                    ? <span style={{ fontWeight: 500, color: '#1e3a5f' }}>{amarre.ctaama}</span>
                                                    : <span style={{ color: '#d1d5db', fontStyle: 'italic' }}>sin asignar</span>
                                                }
                                            </span>
                                            <span>
                                                <span style={{ color: '#6b7280', fontSize: '12px' }}>Amarre 2: </span>
                                                {amarre.ctarel
                                                    ? <span style={{ fontWeight: 500, color: '#1e3a5f' }}>{amarre.ctarel}</span>
                                                    : <span style={{ color: '#d1d5db', fontStyle: 'italic' }}>sin asignar</span>
                                                }
                                            </span>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    </div>

                    {/* Paginación */}
                    {pagination && pagination.totalPages > 1 && (
                        <div className="flex justify-center items-center gap-3 mt-2 pt-3 border-t border-gray-100">
                            <button
                                disabled={page <= 1}
                                onClick={() => setPage(p => p - 1)}
                                className="px-4 py-1.5 text-sm rounded-md border border-gray-300 bg-white text-blue-600 hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                ← Anterior
                            </button>
                            <span className="text-sm text-gray-500">
                                Página <strong>{page}</strong> de <strong>{pagination.totalPages}</strong>
                            </span>
                            <button
                                disabled={page >= pagination.totalPages}
                                onClick={() => setPage(p => p + 1)}
                                className="px-4 py-1.5 text-sm rounded-md border border-gray-300 bg-white text-blue-600 hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                Siguiente →
                            </button>
                        </div>
                    )}
                </div>
            </CustomModal>

            {/* Modal asignación individual */}
            <CustomModal width="560px" open={openAsignacion} onClose={handleCloseAsignacion}>
                <div className="flex flex-col gap-5">
                    <h3 style={{ fontWeight: 600, fontSize: '18px', color: '#1e3a5f' }}>
                        Asignar Cuentas
                    </h3>

                    {/* Badge cuenta 9 */}
                    {selectedAmarre && (
                        <div style={{
                            background: '#eff6ff',
                            border: '1px solid #bfdbfe',
                            borderRadius: '6px',
                            padding: '8px 12px',
                            fontSize: '13px',
                            color: '#1e40af',
                            fontWeight: 500,
                        }}>
                            Cuenta: <strong>{selectedAmarre.ctactb}</strong>
                        </div>
                    )}

                    <CustomSearchInput
                        name="ctaama"
                        label="Cuenta Rubro 6 (CTAAMA)"
                        control={control}
                        width="100%"
                        options={cuentas6}
                        onSearch={setSearchCtaama}
                        loading={isFetchingCuentas6}
                        placeholder="Buscar cuenta rubro 6"
                        variant="secondary"
                    />

                    <CustomSearchInput
                        name="ctarel"
                        label="Cuenta Rubro 7 (CTAREL)"
                        control={control}
                        width="100%"
                        options={cuentas7}
                        onSearch={setSearchCtarel}
                        loading={isFetchingCuentas7}
                        placeholder="Buscar cuenta rubro 7"
                        variant="secondary"
                    />

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '4px' }}>
                        <button
                            onClick={handleCloseAsignacion}
                            style={{
                                padding: '8px 20px', fontSize: '13px',
                                borderRadius: '6px', border: '1px solid #e5e7eb',
                                background: 'white', cursor: 'pointer', color: '#374151',
                            }}
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={onSubmitAsignacion}
                            disabled={isGuardando}
                            style={{
                                padding: '8px 20px', fontSize: '13px',
                                borderRadius: '6px', border: 'none',
                                background: isGuardando ? '#93c5fd' : '#1d4ed8',
                                color: 'white', cursor: isGuardando ? 'not-allowed' : 'pointer',
                                fontWeight: 500,
                            }}
                        >
                            {isGuardando ? 'Guardando...' : 'Guardar'}
                        </button>
                    </div>
                </div>
            </CustomModal>

            <ModalCargaMasivaAmarres
                isOpen={cargaMasivaOpen}
                onClose={() => setCargaMasivaOpen(false)}
            />
        </>
    );
};