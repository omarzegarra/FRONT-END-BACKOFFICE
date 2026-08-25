import BAMContainer from 'modules/bookkeeping/modules/bam/ui/BAMContainer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BAM - Saldos Bancos Por Patrimonio',
};

export default function BAMPrometeoPage() {
    return <BAMContainer />;
}
