export const CheckedIcon = ({ size, fill }: { size?: number, fill?: string }) => {
	return (
		<svg
			width={size || 24}
			height={size || 24}
			viewBox='0 0 25 24'
			fill={fill || 'none'}
			stroke={fill || '#12AC59'}
			xmlns='http://www.w3.org/2000/svg'>
			<rect
				x='3'
				y='2.5'
				width='19'
				height='19'
				rx='5.5'
				fill='white'
			/>
			<rect
				x='3'
				y='2.5'
				width='19'
				height='19'
				rx='5.5'
				stroke='#777EA0'
			/>
			<rect
				x='3'
				y='2.5'
				width='19'
				height='19'
				rx='5.5'
				fill='white'
			/>
			<rect
				x='3'
				y='2.5'
				width='19'
				height='19'
				rx='5.5'
				stroke='#777EA0'
			/>
			<rect
				x='1'
				y='0.5'
				width='23'
				height='23'
				rx='4.71739'
				fill={'#12AC59'}
			/>
			<rect
				x='1'
				y='0.5'
				width='23'
				height='23'
				rx='4.71739'
				stroke={fill || '#12AC59'}
			/>
			<path
				d='M8.25 11.9999L11.08 14.8299L16.75 9.16992'
				stroke='white'
				strokeWidth='1.56522'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</svg>
	);
};
