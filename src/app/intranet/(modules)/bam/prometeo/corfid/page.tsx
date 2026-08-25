import BAMCorFidContainer from 'modules/bookkeeping/modules/bam-corfid/ui/BAMCorFidContainer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BAM - Saldos Bancos Por Patrimonio - CorFid',
};

export default function BAMPrometeoCorFidPage() {
    return <BAMCorFidContainer />;
}
