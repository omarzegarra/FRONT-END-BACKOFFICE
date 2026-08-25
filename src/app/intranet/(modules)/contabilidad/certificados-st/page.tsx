import CertificadosSTContainer from "modules/bookkeeping/modules/certificados-st/ui/CertificadosSTContainer";
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Emisión de Certificados',
}

export default function CertificadosSTPage() {
    return <CertificadosSTContainer />;
}
