'use client';

import { useRouter, usePathname } from 'next/navigation';

export const CronogramasNavigation = () => {
    const router = useRouter();
    const pathname = usePathname();

    const navigationItems = [
        {
            key: 'generar',
            label: 'Generar Cronogramas',
            path: '/intranet/operaciones/cronogramas',
            isActive: pathname === '/intranet/operaciones/cronogramas'
        },
        {
            key: 'consultar',
            label: 'Consultar Cronogramas',
            path: '/intranet/operaciones/cronogramas/consultar',
            isActive: pathname === '/intranet/operaciones/cronogramas/consultar'
        },
        {
            key: 'modificar',
            label: 'Modificar Cronogramas',
            path: '/intranet/operaciones/cronogramas/modificar',
            isActive: pathname === '/intranet/operaciones/cronogramas/modificar'
        },
        {
            key: 'simular',
            label: 'Simulador Crono',
            path: '/intranet/operaciones/cronogramas/simular',
            isActive: pathname === '/intranet/operaciones/cronogramas/simular'
        }
    ];

    return (
        <div className='bg-white border-b border-gray-200'>
            <div className='flex space-x-0'>
                {navigationItems.map((item) => (
                    <button
                        key={item.key}
                        onClick={() => router.push(item.path)}
                        className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors duration-200 ${
                            item.isActive
                                ? 'border-[#3498DB] text-[#3498DB] bg-blue-50'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                    >
                        {item.label}
                    </button>
                ))}
            </div>
        </div>
    );
};