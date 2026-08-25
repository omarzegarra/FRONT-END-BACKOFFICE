'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const ConveniosPage = () => {
    const router = useRouter();
    
    useEffect(() => {
        router.replace('/intranet/facturacion/convenios/gestion-convenios');
    }, [router]);
    
    return null;
};

export default ConveniosPage;
