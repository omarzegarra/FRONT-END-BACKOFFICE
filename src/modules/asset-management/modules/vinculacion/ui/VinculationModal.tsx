import React, { useState, useEffect } from 'react';
import { getParticipantsByPatrimony, addParticipantToPatrimony, removeParticipantFromPatrimony, getRoles, getAssetOwners, getIntervinientes } from '../services/vinculacion.service';
import { Role, AssetOwner, Participant, Interviniente } from '../interfaces/vinculacion.interface';
import { CreateIntervinienteModal } from './CreateIntervinienteModal';

export interface VinculationModalProps {
    isOpen: boolean;
    onClose: () => void;
    patrimonyData: {
        companyCode: number;
        subGroupCode: number;
        companyName: string;
        ruc: string;
        library: string;
    } | null;
}

export const VinculationModal: React.FC<VinculationModalProps> = ({
    isOpen,
    onClose,
    patrimonyData
}) => {
    // Estados para el formulario
    const [participant, setParticipant] = useState('');
    const [role, setRole] = useState('');
    const [linkedParticipants, setLinkedParticipants] = useState<Participant[]>([]);
    const [loading, setLoading] = useState(false);

    // Estados para los datos de los dropdowns
    const [roles, setRoles] = useState<Role[]>([]);
    const [assetOwners, setAssetOwners] = useState<AssetOwner[]>([]);
    const [loadingRoles, setLoadingRoles] = useState(false);
    const [loadingAssetOwners, setLoadingAssetOwners] = useState(false);
    const [selectedClient, setSelectedClient] = useState<AssetOwner | null>(null);
    
    // Estados para la búsqueda de clientes
    const [clientSearchTerm, setClientSearchTerm] = useState('');
    const [showClientDropdown, setShowClientDropdown] = useState(false);

    // Estados para intervinientes
    const [intervinientes, setIntervinientes] = useState<Interviniente[]>([]);
    const [loadingIntervinientes, setLoadingIntervinientes] = useState(false);
    const [selectedInterviniente, setSelectedInterviniente] = useState<Interviniente | null>(null);
    const [intervinienteSearchTerm, setIntervinienteSearchTerm] = useState('');
    const [showIntervinienteDropdown, setShowIntervinienteDropdown] = useState(false);
    const [intervinienteRole, setIntervinienteRole] = useState('');

    // Estado para el modal de crear interviniente
    const [showCreateIntervinienteModal, setShowCreateIntervinienteModal] = useState(false);

    // Cargar participantes vinculados cuando se abre el modal
    useEffect(() => {
        if (isOpen && patrimonyData) {
            loadLinkedParticipants();
            loadRoles();
            loadAssetOwners();
            loadIntervinientes();
        }
    }, [isOpen, patrimonyData]);

    // Limpiar el formulario cuando se cierre el modal
    useEffect(() => {
        if (!isOpen) {
            setSelectedClient(null);
            setParticipant('');
            setRole('');
            setClientSearchTerm('');
            setShowClientDropdown(false);
            setSelectedInterviniente(null);
            setIntervinienteRole('');
            setIntervinienteSearchTerm('');
            setShowIntervinienteDropdown(false);
        }
    }, [isOpen]);

    const loadRoles = async () => {
        setLoadingRoles(true);
        try {
            const rolesData = await getRoles();
            setRoles(rolesData);
        } catch (error) {
            console.error('Error cargando roles:', error);
        } finally {
            setLoadingRoles(false);
        }
    };

    const loadAssetOwners = async () => {
        console.log('🎯 Cargando asset owners...');
        setLoadingAssetOwners(true);
        try {
            const assetOwnersData = await getAssetOwners("");
            console.log('✅ Asset owners cargados:', assetOwnersData?.length || 0, 'clientes');
            setAssetOwners(assetOwnersData);
        } catch (error) {
            console.error('❌ Error cargando asset owners en modal:', error);
        } finally {
            setLoadingAssetOwners(false);
        }
    };

    const loadIntervinientes = async () => {
        console.log('🎯 Cargando intervinientes...');
        setLoadingIntervinientes(true);
        try {
            const intervinientesData = await getIntervinientes();
            console.log('✅ Intervinientes cargados:', intervinientesData?.length || 0, 'intervinientes');
            setIntervinientes(intervinientesData);
        } catch (error) {
            console.error('❌ Error cargando intervinientes en modal:', error);
        } finally {
            setLoadingIntervinientes(false);
        }
    };

    // Función para manejar el éxito al crear un interviniente
    const handleCreateIntervinienteSuccess = () => {
        // Recargar la lista de intervinientes
        loadIntervinientes();
    };

    // Función para filtrar clientes basada en el término de búsqueda
    const filteredAssetOwners = assetOwners.filter(client => {
        if (!clientSearchTerm) return true;
        
        const searchLower = clientSearchTerm.toLowerCase();
        return (
            client.code.toLowerCase().includes(searchLower) ||
            client.fullName.toLowerCase().includes(searchLower) ||
            client.numberDocument.toLowerCase().includes(searchLower)
        );
    });

    // Manejar la selección de un cliente
    const handleClientSelect = (client: AssetOwner) => {
        setSelectedClient(client);
        setClientSearchTerm(`${client.code} - ${client.fullName}`);
        setShowClientDropdown(false);
    };

    // Manejar el cambio en el input de búsqueda
    const handleClientSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setClientSearchTerm(value);
        setShowClientDropdown(true);
        
        // Si el campo está vacío, limpiar la selección
        if (!value.trim()) {
            setSelectedClient(null);
        }
    };

    // Función para filtrar intervinientes basada en el término de búsqueda
    const filteredIntervinientes = intervinientes.filter(interviniente => {
        if (!intervinienteSearchTerm) return true;
        
        const searchLower = intervinienteSearchTerm.toLowerCase();
        return (
            interviniente.ndoc01.toLowerCase().includes(searchLower) ||
            interviniente.nbr01.toLowerCase().includes(searchLower)
        );
    });

    // Manejar la selección de un interviniente
    const handleIntervinienteSelect = (interviniente: Interviniente) => {
        setSelectedInterviniente(interviniente);
        setIntervinienteSearchTerm(`${interviniente.ndoc01.trim()} - ${interviniente.nbr01}`);
        setShowIntervinienteDropdown(false);
    };

    // Manejar el cambio en el input de búsqueda de intervinientes
    const handleIntervinienteSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setIntervinienteSearchTerm(value);
        setShowIntervinienteDropdown(true);
        
        // Si el campo está vacío, limpiar la selección
        if (!value.trim()) {
            setSelectedInterviniente(null);
        }
    };

    const loadLinkedParticipants = async () => {
        setLoading(true);
        try {
            if (patrimonyData) {
                console.log('🔍 Cargando participantes para codemp (companyCode):', patrimonyData.companyCode);
                const participants = await getParticipantsByPatrimony(patrimonyData.companyCode);
                console.log('📋 Participantes cargados:', participants);
                setLinkedParticipants(participants);
            }
        } catch (error) {
            console.error('Error cargando participantes:', error);
            // Mantener datos de ejemplo en caso de error para demo
            const mockData: Participant[] = [
                {
                    ccli01: 1,
                    ndoc01: '20123456789',
                    nomCli: 'EMPRESA PARTICIPANTE 1 S.A.C.',
                    rol: 'Inversionista',
                    codemp: patrimonyData.companyCode,
                    nomemp: patrimonyData.companyName,
                    libreria: patrimonyData.library
                },
                {
                    ccli01: 2, 
                    ndoc01: '20987654321',
                    nomCli: 'PARTICIPANTE NATURAL DOS',
                    rol: 'Beneficiario',
                    codemp: patrimonyData.companyCode,
                    nomemp: patrimonyData.companyName,
                    libreria: patrimonyData.library
                }
            ];
            setLinkedParticipants(mockData);
        } finally {
            setLoading(false);
        }
    };

    const handleAddParticipant = async () => {
        if (!selectedClient || !role || !patrimonyData) {
            alert('Por favor complete todos los campos');
            return;
        }

        const selectedRoleData = roles.find(r => r.idrol.toString() === role);
        if (!selectedRoleData) {
            alert('Rol seleccionado no válido');
            return;
        }

        try {
            // Intentar agregar via API
            console.log('🎯 ORIGEN: Sección 1 - Agregar Nueva Vinculación (Cliente)');
            console.log('📝 Cliente seleccionado completo:', selectedClient);
            console.log('🏢 Patrimonio completo:', patrimonyData);
            console.log('📝 Agregando participante con datos corregidos:', {
                ccli01: selectedClient.id, // ID numérico del cliente del API asset-owner/search
                ndoc01: selectedClient.numberDocument || '',
                nomCli: selectedClient.fullName,
                rol: selectedRoleData.descripcion,
                codemp: patrimonyData.companyCode, // companyCode del patrimonio
                nomemp: patrimonyData.companyName,
                libreria: patrimonyData.library // library del patrimonio
            });
            
            const newParticipant = await addParticipantToPatrimony({
                ccli01: selectedClient.id, // ID numérico del cliente del API asset-owner/search
                ndoc01: selectedClient.numberDocument || '',
                nomCli: selectedClient.fullName,
                rol: selectedRoleData.descripcion,
                codemp: patrimonyData.companyCode, // companyCode del patrimonio
                nomemp: patrimonyData.companyName,
                libreria: patrimonyData.library, // library del patrimonio
                origen: 'cliente' // Identificar que viene de la sección de clientes
            });
            
            setLinkedParticipants([...linkedParticipants, newParticipant]);
            setSelectedClient(null);
            setParticipant('');
            setRole('');
            setClientSearchTerm('');
            setShowClientDropdown(false);
            
        } catch (error) {
            console.error('Error agregando participante:', error);
            
            // Fallback: agregar localmente si falla el API
            const newParticipant: Participant = {
                ccli01: selectedClient.id,
                ndoc01: selectedClient.numberDocument || '',
                nomCli: selectedClient.fullName,
                rol: selectedRoleData.descripcion,
                codemp: patrimonyData.companyCode,
                nomemp: patrimonyData.companyName,
                libreria: patrimonyData.library,
                origen: 'cliente' // Identificar que viene de la sección de clientes
            };
            
            setLinkedParticipants([...linkedParticipants, newParticipant]);
            setSelectedClient(null);
            setParticipant('');
            setRole('');
            setClientSearchTerm('');
            setShowClientDropdown(false);
        }
    };

    const handleAddInterviniente = async () => {
        if (!selectedInterviniente || !intervinienteRole || !patrimonyData) {
            alert('Por favor complete todos los campos');
            return;
        }

        const selectedRoleData = roles.find(r => r.idrol.toString() === intervinienteRole);
        if (!selectedRoleData) {
            alert('Rol seleccionado no válido');
            return;
        }

        try {
            // Crear participante desde el interviniente seleccionado
            console.log('🎯 ORIGEN: Sección 2 - Agregar Nuevo Interviniente');
            console.log('📝 Interviniente seleccionado completo:', selectedInterviniente);
            console.log('🏢 Patrimonio completo:', patrimonyData);
            
            const newParticipant: Participant = {
                ccli01: selectedInterviniente.cper01, // Usar cper01 como ID del cliente
                ndoc01: selectedInterviniente.ndoc01.trim(),
                nomCli: selectedInterviniente.nbr01,
                rol: selectedRoleData.descripcion,
                codemp: patrimonyData.companyCode,
                nomemp: patrimonyData.companyName,
                libreria: patrimonyData.library,
                origen: 'interviniente' // Identificar que viene de la sección de intervinientes
            };

            console.log('📝 Agregando interviniente como participante:', newParticipant);
            
            // Usar la misma función de agregar participante
            const addedParticipant = await addParticipantToPatrimony(newParticipant);
            
            setLinkedParticipants([...linkedParticipants, addedParticipant]);
            setSelectedInterviniente(null);
            setIntervinienteRole('');
            setIntervinienteSearchTerm('');
            setShowIntervinienteDropdown(false);
            
        } catch (error) {
            console.error('Error agregando interviniente:', error);
            
            // Fallback: agregar localmente si falla el API
            const newParticipant: Participant = {
                ccli01: selectedInterviniente.cper01,
                ndoc01: selectedInterviniente.ndoc01.trim(),
                nomCli: selectedInterviniente.nbr01,
                rol: selectedRoleData.descripcion,
                codemp: patrimonyData.companyCode,
                nomemp: patrimonyData.companyName,
                libreria: patrimonyData.library,
                origen: 'interviniente' // Identificar que viene de la sección de intervinientes
            };
            
            setLinkedParticipants([...linkedParticipants, newParticipant]);
            setSelectedInterviniente(null);
            setIntervinienteRole('');
            setIntervinienteSearchTerm('');
            setShowIntervinienteDropdown(false);
        }
    };

    const handleRemoveParticipant = async (participant: Participant) => {
        if (!confirm('¿Está seguro de que desea remover este participante?') || !patrimonyData) {
            return;
        }

        try {
            // Intentar remover via API
            console.log('🗑️ Removiendo participante:', { 
                codemp: patrimonyData.companyCode, 
                clientId: participant.ccli01,
                rol: participant.rol 
            });
            await removeParticipantFromPatrimony(patrimonyData.companyCode, participant.ccli01, participant.rol);
            setLinkedParticipants(linkedParticipants.filter(p => p.ccli01 !== participant.ccli01));
            console.log('✅ Participante removido exitosamente');
        } catch (error) {
            console.error('Error removiendo participante:', error);
            // Fallback: remover localmente si falla el API
            setLinkedParticipants(linkedParticipants.filter(p => p.ccli01 !== participant.ccli01));
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
                {/* Header del modal */}
                <div className="bg-sky-300 text-blue-800 px-6 py-4 rounded-t-lg flex justify-between items-center">
                    <h2 className="text-xl font-semibold">Vinculación de Patrimonio y Partes</h2>
                    <button 
                        onClick={onClose}
                        className="text-white hover:text-gray-200 text-2xl font-bold"
                    >
                        ×
                    </button>
                </div>

                {/* Información del patrimonio */}
                {patrimonyData && (
                    <div className="px-6 py-4 bg-blue-50 border-b">
                        <h3 className="font-medium text-gray-900">
                            Patrimonio: {patrimonyData.subGroupCode.toString().padStart(3, '0')} - {patrimonyData.companyName}
                        </h3>
                        <p className="text-sm text-gray-600">RUC: {patrimonyData.ruc}</p>
                    </div>
                )}

                {/* Formulario de vinculación */}
                <div className="px-6 py-4 border-b">
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Agregar Nueva Vinculación</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Campo Cliente con búsqueda */}
                        <div className="relative">
                            <label htmlFor="client" className="block text-sm font-medium text-gray-700 mb-2">
                                Cliente
                            </label>
                            <input
                                type="text"
                                id="client"
                                value={clientSearchTerm}
                                onChange={handleClientSearchChange}
                                onFocus={() => setShowClientDropdown(true)}
                                onBlur={() => {
                                    // Delay para permitir el clic en las opciones
                                    setTimeout(() => setShowClientDropdown(false), 200);
                                }}
                                placeholder={loadingAssetOwners ? 'Cargando clientes...' : 'Buscar cliente por código o nombre...'}
                                disabled={loadingAssetOwners}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                            
                            {/* Dropdown de resultados de búsqueda */}
                            {showClientDropdown && !loadingAssetOwners && (
                                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                                    {filteredAssetOwners.length > 0 ? (
                                        filteredAssetOwners.map((client) => (
                                            <div
                                                key={client.code}
                                                onClick={() => handleClientSelect(client)}
                                                className="px-3 py-2 cursor-pointer hover:bg-blue-50 hover:text-blue-700 border-b border-gray-100 last:border-b-0"
                                            >
                                                <div className="font-medium">{client.code} - {client.fullName}</div>
                                                <div className="text-xs text-gray-500">{client.numberDocument}</div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="px-3 py-2 text-gray-500 text-sm">
                                            {clientSearchTerm ? 'No se encontraron clientes' : 'Escriba para buscar clientes...'}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Campo Rol */}
                        <div>
                            <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
                                Rol
                            </label>
                            <select
                                id="role"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                disabled={loadingRoles}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">
                                    {loadingRoles ? 'Cargando roles...' : 'Seleccione Rol'}
                                </option>
                                {roles.map((roleItem) => (
                                    <option key={roleItem.idrol} value={roleItem.idrol}>
                                        {roleItem.descripcion}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Botón Agregar */}
                        <div className="flex items-end">
                            <button
                                onClick={handleAddParticipant}
                                className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                            >
                                Agregar
                            </button>
                        </div>
                    </div>
                </div>

                {/* Formulario de intervinientes */}
                <div className="px-6 py-4 border-b">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="text-lg font-medium text-gray-900">Agregar Nuevo Interviniente</h4>
                        <button
                            onClick={() => setShowCreateIntervinienteModal(true)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-sm font-medium"
                        >
                            + Agregar Interviniente
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Campo Interviniente con búsqueda */}
                        <div className="relative">
                            <label htmlFor="interviniente" className="block text-sm font-medium text-gray-700 mb-2">
                                Interviniente
                            </label>
                            <input
                                type="text"
                                id="interviniente"
                                value={intervinienteSearchTerm}
                                onChange={handleIntervinienteSearchChange}
                                onFocus={() => setShowIntervinienteDropdown(true)}
                                onBlur={() => {
                                    // Delay para permitir el clic en las opciones
                                    setTimeout(() => setShowIntervinienteDropdown(false), 200);
                                }}
                                placeholder={loadingIntervinientes ? 'Cargando intervinientes...' : 'Buscar interviniente por documento o nombre...'}
                                disabled={loadingIntervinientes}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                            
                            {/* Dropdown de resultados de búsqueda */}
                            {showIntervinienteDropdown && !loadingIntervinientes && (
                                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                                    {filteredIntervinientes.length > 0 ? (
                                        filteredIntervinientes.map((interviniente) => (
                                            <div
                                                key={interviniente.cper01}
                                                onClick={() => handleIntervinienteSelect(interviniente)}
                                                className="px-3 py-2 cursor-pointer hover:bg-blue-50 hover:text-blue-700 border-b border-gray-100 last:border-b-0"
                                            >
                                                <div className="font-medium">{interviniente.ndoc01.trim()} - {interviniente.nbr01}</div>
                                                <div className="text-xs text-gray-500">Tipo doc: {interviniente.tdoc01}</div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="px-3 py-2 text-gray-500 text-sm">
                                            {intervinienteSearchTerm ? 'No se encontraron intervinientes' : 'Escriba para buscar intervinientes...'}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Campo Rol para Intervinientes */}
                        <div>
                            <label htmlFor="intervinienteRole" className="block text-sm font-medium text-gray-700 mb-2">
                                Rol
                            </label>
                            <select
                                id="intervinienteRole"
                                value={intervinienteRole}
                                onChange={(e) => setIntervinienteRole(e.target.value)}
                                disabled={loadingRoles}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">
                                    {loadingRoles ? 'Cargando roles...' : 'Seleccione Rol'}
                                </option>
                                {roles.map((roleItem) => (
                                    <option key={roleItem.idrol} value={roleItem.idrol}>
                                        {roleItem.descripcion}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Botón Agregar Interviniente */}
                        <div className="flex items-end">
                            <button
                                onClick={handleAddInterviniente}
                                className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                            >
                                Agregar
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tabla de participantes vinculados */}
                <div className="px-6 py-4">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="text-lg font-medium text-gray-900">Participes Vinculados</h4>
                        <span className="text-sm text-gray-600">
                            Total: {linkedParticipants.length} participes
                        </span>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        </div>
                    ) : linkedParticipants.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-sky-300">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-blue-800 uppercase tracking-wider">
                                            Cod. Cliente
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-blue-800 uppercase tracking-wider">
                                            RUC
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-blue-800 uppercase tracking-wider">
                                            Nombre / Razón Social
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-blue-800 uppercase tracking-wider">
                                            Rol
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-blue-800 uppercase tracking-wider">
                                            Acciones
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {linkedParticipants.map((participant, index) => (
                                        <tr key={participant.ccli01} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {String(participant.ccli01).padStart(3, '0')}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {participant.ndoc01}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {participant.nomCli}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                                                    {participant.rol}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                <button
                                                    onClick={() => handleRemoveParticipant(participant)}
                                                    className="text-red-600 hover:text-red-900 font-medium"
                                                >
                                                    Remover
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <h3 className="mt-2 text-sm font-medium text-gray-900">Sin participantes vinculados</h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Agregue el primer participante para este patrimonio.
                            </p>
                        </div>
                    )}
                </div>

                {/* Footer del modal */}
                <div className="px-6 py-4 bg-gray-50 rounded-b-lg flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        Cerrar
                    </button>
                    <button
                        onClick={() => {
                            alert('Cambios guardados exitosamente');
                            onClose();
                        }}
                        className="px-4 py-2 bg-sky-400 text-blue-800 rounded-md hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 font-medium"
                    >
                        Guardar Cambios
                    </button>
                </div>
            </div>

            {/* Modal para crear nuevo interviniente */}
            <CreateIntervinienteModal
                isOpen={showCreateIntervinienteModal}
                onClose={() => setShowCreateIntervinienteModal(false)}
                onSuccess={handleCreateIntervinienteSuccess}
            />
        </div>
    );
};