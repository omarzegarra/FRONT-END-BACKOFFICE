const layout = ({ children }: { children: React.ReactNode }) => {
	return (
		<section className='max-w-7xl w-full mx-auto min-h-[calc(100vh-20rem)] bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-8 relative'>
			{children}
		</section>
	);
};

export default layout;
