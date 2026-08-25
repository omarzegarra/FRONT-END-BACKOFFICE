import { EditLetterInstruction } from 'modules/values/modules/register-letters/components/EditLetterInstructions/EditLetterInstruction';
import { Suspense } from 'react';

export default function EditarCartaPage() {
	return (
		<Suspense>
			<EditLetterInstruction />
		</Suspense>
	);
}
