'use client';
import { SMVFMForm } from 'modules/accounting/modules/smv-fondos-mutuos/components/smvFMForm';
import { Suspense } from 'react';

export default function SMVFondosPage() {
    return (
        <Suspense>
            <SMVFMForm />
        </Suspense>
    );
}
