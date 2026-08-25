'use client';

export default function CertificadosSTLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div>
			{/* Ocultar el TopSubMenu para esta página */}
			<style jsx global>{`
				/* Ocultar el menú de tabs superior solo para esta página */
				.MuiBox-root[style*="background-color: white"][style*="display: flex"][style*="align-items: center"][style*="padding-left: 40px"] {
					display: none !important;
				}
			`}</style>
			{children}
		</div>
	);
}
