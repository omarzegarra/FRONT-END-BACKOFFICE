'use client';

import React, { useState, useEffect } from 'react';
import { Company, CompanyOption } from '../interfaces/vinculacion.interface';
import { getAllCompaniesWithPatrimony, getPatrimonyByCompanyCode, getAllPatrimonies } from '../services/vinculacion.service';
import { VinculationModal } from './VinculationModal';

export const VinculacionContainer: React.FC = () => {
    // Estados para las empresas y el dropdown
    const [companies, setCompanies] = useState<CompanyOption[]>([]);
    const [selectedCompany, setSelectedCompany] = useState<CompanyOption | null>(null);
    const [loadingCompanies, setLoadingCompanies] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [showDropdown, setShowDropdown] = useState(false);
    
    // Estados para los datos de la tabla
    const [patrimonies, setPatrimonies] = useState<Company[]>([]);
    const [loadingPatrimonies, setLoadingPatrimonies] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    // Estados para el modal de vinculación
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPatrimony, setSelectedPatrimony] = useState<Company | null>(null);

    // Filtrar empresas basado en el término de búsqueda
    const filteredCompanies = companies.filter(company => 
        company.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.subGroupCode.toString().includes(searchTerm) ||
        company.companyName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Función para formatear el número de patrimonio con 3 dígitos
    const formatPatrimonyNumber = (number: number): string => {
        return number.toString().padStart(3, '0');
    };

    // Cargar empresas y patrimonios al montar el componente
    useEffect(() => {
        loadCompanies();
        loadAllPatrimonies(); // Cargar todos los patrimonios al inicio
    }, []);

    // Cerrar dropdown al hacer clic fuera
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest('.dropdown-container')) {
                setShowDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const loadCompanies = async () => {
        setLoadingCompanies(true);
        try {
            const companiesData = await getAllCompaniesWithPatrimony();
            setCompanies(companiesData);
            console.log('✅ Empresas cargadas en el componente:', companiesData);
        } catch (error) {
            console.error('❌ Error cargando empresas:', error);
            alert('Error al cargar las empresas: ' + (error as any).message);
        } finally {
            setLoadingCompanies(false);
        }
    };

    const loadAllPatrimonies = async () => {
        setLoadingPatrimonies(true);
        try {
            const patrimoniesData = await getAllPatrimonies();
            setPatrimonies(patrimoniesData);
            setHasSearched(true); // Marcar como que ya se han cargado datos
            console.log('✅ Todos los patrimonios cargados:', patrimoniesData);
        } catch (error) {
            console.error('❌ Error cargando patrimonios:', error);
            alert('Error al cargar los patrimonios: ' + (error as any).message);
        } finally {
            setLoadingPatrimonies(false);
        }
    };

    const handleSearch = async () => {
        setLoadingPatrimonies(true);
        setHasSearched(true);
        
        try {
            if (selectedCompany) {
                // Buscar patrimonio de una empresa específica
                console.log('🔍 Buscando patrimonio para empresa:', selectedCompany.companyCode);
                const patrimonyData = await getPatrimonyByCompanyCode(selectedCompany.companyCode);
                setPatrimonies(patrimonyData);
                console.log('✅ Patrimonio cargado para empresa específica:', patrimonyData);
            } else {
                // Mostrar todos los patrimonios si no hay empresa seleccionada
                console.log('🔍 Cargando todos los patrimonios...');
                const allPatrimoniesData = await getAllPatrimonies();
                setPatrimonies(allPatrimoniesData);
                console.log('✅ Todos los patrimonios cargados:', allPatrimoniesData);
            }
        } catch (error) {
            console.error('❌ Error buscando patrimonio:', error);
            alert('Error al buscar patrimonio: ' + (error as any).message);
            setPatrimonies([]);
        } finally {
            setLoadingPatrimonies(false);
        }
    };

    const handleCompanySelect = (company: CompanyOption) => {
        setSelectedCompany(company);
        setSearchTerm(company.label);
        setShowDropdown(false);
        // Limpiar resultados cuando se cambia la empresa
        setPatrimonies([]);
        setHasSearched(false);
    };

    const handleSearchTermChange = (value: string) => {
        setSearchTerm(value);
        setShowDropdown(true);
        
        // Si el usuario borra completamente, limpiar selección
        if (!value) {
            setSelectedCompany(null);
        }
    };

    const handleVincular = (patrimony: Company) => {
        console.log('🔗 Abrir modal de vinculación para:', patrimony);
        setSelectedPatrimony(patrimony);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedPatrimony(null);
    };

    return (
        <div className='container mx-auto p-6'>
            <div className='bg-white rounded-lg shadow-sm border border-gray-200'>
                {/* Header */}
                <div className='bg-sky-300 text-blue-800 px-6 py-4 rounded-t-lg'>
                    <h1 className='text-xl font-semibold'>CONSULTAR Y EDITAR VINCULACIÓN</h1>
                </div>

                {/* Formulario de búsqueda */}
                <div className='p-6 border-b border-gray-200'>
                    <div className='flex items-center gap-4'>
                        {/* Input de búsqueda con dropdown personalizado */}
                        <div className='dropdown-container flex-1 relative'>
                            <input
                                type='text'
                                value={searchTerm}
                                onChange={(e) => handleSearchTermChange(e.target.value)}
                                onFocus={() => setShowDropdown(true)}
                                placeholder={loadingCompanies ? 'Cargando empresas...' : 'Busque por código o nombre de empresa...'}
                                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                disabled={loadingCompanies}
                            />
                            
                            {/* Dropdown de empresas filtradas */}
                            {showDropdown && filteredCompanies.length > 0 && (
                                <div className='absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto'>
                                    {filteredCompanies.map((company) => (
                                        <div
                                            key={company.companyCode}
                                            onClick={() => handleCompanySelect(company)}
                                            className='px-3 py-2 cursor-pointer hover:bg-blue-50 border-b border-gray-100 last:border-b-0'
                                        >
                                            <div className='font-medium text-gray-900'>
                                                {formatPatrimonyNumber(company.subGroupCode)} - {company.companyName}
                                            </div>
                                            <div className='text-sm text-gray-500'>
                                                RUC: {company.ruc}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            
                            {/* Mensaje cuando no hay resultados */}
                            {showDropdown && searchTerm && filteredCompanies.length === 0 && (
                                <div className='absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg p-3'>
                                    <div className='text-gray-500 text-sm'>
                                        No se encontraron empresas que coincidan con "{searchTerm}"
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Botón de búsqueda */}
                        <button
                            onClick={handleSearch}
                            className='px-6 py-2 bg-sky-400 text-blue-800 rounded-md hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 disabled:bg-sky-200 disabled:cursor-not-allowed flex items-center font-medium'
                            disabled={loadingPatrimonies}
                        >
                            <svg className='w-4 h-4 mr-2' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' />
                            </svg>
                            {loadingPatrimonies ? 'BUSCANDO...' : (selectedCompany ? 'BUSCAR' : 'MOSTRAR TODOS')}
                        </button>

                        {/* Botón para limpiar selección */}
                        {selectedCompany && (
                            <button
                                onClick={() => {
                                    setSelectedCompany(null);
                                    setSearchTerm('');
                                    loadAllPatrimonies(); // Cargar todos los patrimonios al limpiar
                                }}
                                className='px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 flex items-center'
                                disabled={loadingPatrimonies}
                            >
                                <svg className='w-4 h-4 mr-2' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                                </svg>
                                LIMPIAR
                            </button>
                        )}
                    </div>
                    
                    {/* Mostrar empresa seleccionada */}
                    {selectedCompany && (
                        <div className='mt-3 p-3 bg-blue-50 rounded-md'>
                            <div className='text-sm text-blue-800'>
                                <strong>Empresa seleccionada:</strong> {formatPatrimonyNumber(selectedCompany.subGroupCode)} - {selectedCompany.companyName}
                            </div>
                            <div className='text-xs text-blue-600 mt-1'>
                                RUC: {selectedCompany.ruc}
                            </div>
                        </div>
                    )}
                </div>

                {/* Tabla de resultados */}
                {hasSearched && (
                    <div className='p-6'>
                        {loadingPatrimonies ? (
                            /* Loading state */
                            <div className='flex items-center justify-center py-12'>
                                <div className='text-center'>
                                    <svg className='animate-spin -ml-1 mr-3 h-8 w-8 text-blue-600 mx-auto mb-4' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                        <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                        <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                                    </svg>
                                    <p className='text-gray-600'>Buscando patrimonio...</p>
                                </div>
                            </div>
                        ) : patrimonies.length > 0 ? (
                            /* Tabla con datos */
                            <>
                                {/* Contador de resultados */}
                                <div className='mb-4 flex justify-between items-center'>
                                    <div className='text-sm text-gray-600'>
                                        {selectedCompany ? 
                                            `Mostrando ${patrimonies.length} patrimonio(s) de ${selectedCompany.companyName}` :
                                            `Mostrando todos los patrimonios (${patrimonies.length} total)`
                                        }
                                    </div>
                                    {patrimonies.length > 1 && (
                                        <div className='text-xs text-gray-500'>
                                            &lt;&lt; Anterior | Mostrando {patrimonies.length} resultado(s) | Siguiente &gt;&gt;
                                        </div>
                                    )}
                                </div>

                                <div className='overflow-x-auto'>
                                <table className='min-w-full divide-y divide-gray-200'>
                                    <thead className='bg-sky-300'>
                                        <tr>
                                            <th className='px-6 py-3 text-left text-xs font-medium text-blue-800 uppercase tracking-wider'>
                                                Nro Patrimonio
                                            </th>
                                            <th className='px-6 py-3 text-left text-xs font-medium text-blue-800 uppercase tracking-wider'>
                                                Patrimonio
                                            </th>
                                            <th className='px-6 py-3 text-left text-xs font-medium text-blue-800 uppercase tracking-wider'>
                                                RUC
                                            </th>
                                            <th className='px-6 py-3 text-left text-xs font-medium text-blue-800 uppercase tracking-wider'>
                                                Acciones
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className='bg-white divide-y divide-gray-200'>
                                        {patrimonies.map((patrimony, index) => (
                                            <tr key={`${patrimony.companyCode}-${patrimony.subGroupCode}-${index}`} className='hover:bg-gray-50'>
                                                <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
                                                    {formatPatrimonyNumber(patrimony.subGroupCode)}
                                                </td>
                                                <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
                                                    {patrimony.companyName}
                                                </td>
                                                <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
                                                    {patrimony.ruc}
                                                </td>
                                                <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
                                                    <button
                                                        onClick={() => handleVincular(patrimony)}
                                                        className='inline-flex items-center p-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                                                        title='Vincular patrimonio'
                                                    >
                                                        <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1' />
                                                        </svg>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            </>
                        ) : (
                            /* Sin resultados */
                            <div className='text-center py-12'>
                                <svg className='mx-auto h-12 w-12 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
                                </svg>
                                <h3 className='mt-2 text-sm font-medium text-gray-900'>Sin resultados</h3>
                                <p className='mt-1 text-sm text-gray-500'>
                                    No se encontraron patrimonios para la empresa seleccionada.
                                </p>
                            </div>
                        )}

                        {/* Paginación */}
                        {patrimonies.length > 0 && (
                            <div className='flex items-center justify-between mt-6'>
                                <button className='px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'>
                                    &lt;&lt; Anterior
                                </button>
                                <span className='text-sm text-gray-700'>
                                    Mostrando {patrimonies.length} resultado(s)
                                </span>
                                <button className='px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'>
                                    Siguiente &gt;&gt;
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Modal de vinculación */}
            <VinculationModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                patrimonyData={selectedPatrimony ? {
                    companyCode: selectedPatrimony.companyCode,
                    subGroupCode: selectedPatrimony.subGroupCode,
                    companyName: selectedPatrimony.companyName,
                    ruc: selectedPatrimony.ruc,
                    library: selectedPatrimony.library
                } : null}
            />
        </div>
    );
};