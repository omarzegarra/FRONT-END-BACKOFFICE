import React from 'react';

export const HeaderSectionLinkage = ({
	description,
}: {
	description: string;
}) => {
	return (
		<div className='flex items-center gap-2 flex-col justify-center'>
			<h2 className='text-xl sm:text-2xl font-medium'>Tipo de vinculaciones</h2>
			<p className='text-sm text-justify hyphens-auto'>{description}</p>
		</div>
	);
};
