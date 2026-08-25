import React, { useState } from 'react';
import { createInterviniente } from '../services/vinculacion.service';

export interface CreateIntervinienteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

// Tipos de documento con sus códigos correspondientes
const DOCUMENT_TYPES = [
    { label: 'DNI', value: 1 },
    { label: 'RUC', value: 6 },
    { label: 'PASAPORTE', value: 7 },
    { label: 'CE', value: 4 },
    { label: 'OTRO', value: 9 }
];

export const CreateIntervinienteModal: React.FC<CreateIntervinienteModalProps> = ({
    isOpen,
    onClose,
    onSuccess
}) => {
    // Estados del formulario
    const [tipoDocumento, setTipoDocumento] = useState('');
    const [nroDocumento, setNroDocumento] = useState('');
    const [nombres, setNombres] = useState('');
    const [apellidos, setApellidos] = useState('');
    const [razonSocial, setRazonSocial] = useState('');
    const [loading, setLoading] = useState(false);

    // Verificar si es RUC (tipo documento 6)
    const isRuc = tipoDocumento === '6';

    // Limpiar formulario cuando se cierre el modal
    React.useEffect(() => {
        if (!isOpen) {
            setTipoDocumento('');
            setNroDocumento('');
            setNombres('');
            setApellidos('');
            setRazonSocial('');
        }
    }, [isOpen]);

    // Limpiar campos de nombre cuando cambie el tipo de documento
    React.useEffect(() => {
        setNombres('');
        setApellidos('');
        setRazonSocial('');
    }, [tipoDocumento]);

    // Función para obtener el usuario logueado (placeholder por ahora)
    const getCurrentUser = () => {
        // TODO: Obtener del contexto de autenticación real
        return 'admin'; // Placeholder
    };

    // Validar formulario
    const isFormValid = () => {
        if (!tipoDocumento || !nroDocumento.trim()) {
            return false;
        }
        
        if (isRuc) {
            // Para RUC solo necesitamos razón social
            return razonSocial.trim() !== '';
        } else {
            // Para otros tipos necesitamos nombres y apellidos
            return nombres.trim() !== '' && apellidos.trim() !== '';
        }
    };

    // Manejar el guardado
    const handleSave = async () => {
        if (!isFormValid()) {
            alert('Por favor complete todos los campos');
            return;
        }

        setLoading(true);

        try {
            // Preparar datos para la API
            const requestData = {
                nbr01: isRuc ? razonSocial.trim() : `${nombres.trim()} ${apellidos.trim()}`,
                tdoc01: parseInt(tipoDocumento),
                ndoc01: nroDocumento.trim(),
                rol: "FIDEICOMITENTE",
                ureg01: getCurrentUser(),
                odoc01: ""
            };

            console.log('📝 Creando interviniente:', requestData);

            // Llamar a la API via gateway
            const result = await createInterviniente(requestData);
            console.log('✅ Interviniente creado exitosamente:', result);

            // Mostrar mensaje de éxito
            alert('Interviniente creado exitosamente');
            
            // Llamar callback de éxito para refrescar la lista
            onSuccess();
            
            // Cerrar modal
            onClose();

        } catch (error) {
            console.error('❌ Error creando interviniente:', error);
            alert('Error al crear el interviniente. Por favor intente nuevamente.');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
                {/* Header del modal */}
                <div className="bg-sky-300 text-blue-800 px-6 py-4 rounded-t-lg flex justify-between items-center">
                    <h2 className="text-xl font-semibold">Agregar Nuevo Interviniente</h2>
                    <button 
                        onClick={onClose}
                        className="text-white hover:text-gray-200 text-2xl font-bold"
                    >
                        ×
                    </button>
                </div>

                {/* Contenido del modal */}
                <div className="px-6 py-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Tipo de Documento */}
                        <div>
                            <label htmlFor="tipoDocumento" className="block text-sm font-medium text-gray-700 mb-2">
                                Tipo Documento <span className="text-red-500">*</span>
                            </label>
                            <select
                                id="tipoDocumento"
                                value={tipoDocumento}
                                onChange={(e) => setTipoDocumento(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">Seleccione tipo de documento</option>
                                {DOCUMENT_TYPES.map((type) => (
                                    <option key={type.value} value={type.value}>
                                        {type.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Número de Documento */}
                        <div>
                            <label htmlFor="nroDocumento" className="block text-sm font-medium text-gray-700 mb-2">
                                Nro de Documento <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="nroDocumento"
                                value={nroDocumento}
                                onChange={(e) => setNroDocumento(e.target.value)}
                                placeholder="Ingrese número de documento"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        {/* Campos condicionales según tipo de documento */}
                        {isRuc ? (
                            /* Para RUC - Solo Razón Social */
                            <div className="md:col-span-2">
                                <label htmlFor="razonSocial" className="block text-sm font-medium text-gray-700 mb-2">
                                    Razón Social <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="razonSocial"
                                    value={razonSocial}
                                    onChange={(e) => setRazonSocial(e.target.value)}
                                    placeholder="Ingrese razón social"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        ) : (
                            /* Para otros tipos - Nombres y Apellidos */
                            <>
                                <div>
                                    <label htmlFor="nombres" className="block text-sm font-medium text-gray-700 mb-2">
                                        Nombres <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="nombres"
                                        value={nombres}
                                        onChange={(e) => setNombres(e.target.value)}
                                        placeholder="Ingrese nombres"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="apellidos" className="block text-sm font-medium text-gray-700 mb-2">
                                        Apellidos <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="apellidos"
                                        value={apellidos}
                                        onChange={(e) => setApellidos(e.target.value)}
                                        placeholder="Ingrese apellidos"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Footer del modal */}
                <div className="px-6 py-4 bg-gray-50 rounded-b-lg flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={loading || !isFormValid()}
                        className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Guardando...' : 'Guardar'}
                    </button>
                </div>
            </div>
        </div>
    );
};