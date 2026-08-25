'use client';

import { usePathname } from 'next/navigation';
import { GenerarCronogramasContainer } from './GenerarCronogramasContainer';
import { ConsultarCronogramasContainer } from './ConsultarCronogramasContainer';
import { ModificarCronogramasContainer } from './ModificarCronogramasContainer';
import { SimuladorCronoContainer } from './SimuladorCronoContainer';

export const CronogramasMainContainer = () => {
    const pathname = usePathname();
    
    // Determinar qué contenedor mostrar basándose en la URL
    const getActiveContainer = () => {
        if (pathname.includes('/consultar')) return 'consultar';
        if (pathname.includes('/modificar')) return 'modificar';
        if (pathname.includes('/simular')) return 'simuladorCrono';
        return 'generar';
    };
    
    const activeContainer = getActiveContainer();

    return (
        <div className='w-full min-h-screen bg-[#F3F3FA]'>
            {/* Contenido basado en la URL */}
            {activeContainer === 'generar' && <GenerarCronogramasContainer />}
            {activeContainer === 'consultar' && <ConsultarCronogramasContainer />}
            {activeContainer === 'modificar' && <ModificarCronogramasContainer />}
            {activeContainer === 'simuladorCrono' && <SimuladorCronoContainer />}
        </div>
    );
};