'use client';
import { useFilterBoxAccountingFideicomiso } from './useFilterBoxAccountingFideicomiso';
import { SearchIcon } from '@global/icons';

export const FilterBoxAccountingFideicomiso = () => {

	const {
		handleSubmit,
		busquedaEmpresa,
		mostrarDropdown,
		empresasFiltradas,
		handleBusquedaChange,
		handleFocusEmpresa,
		handleSelectEmpresa,
		handleSelectTodos,
		handleBlurEmpresa,
	} = useFilterBoxAccountingFideicomiso();

	return (
		<form
			onSubmit={handleSubmit}
			className='bg-white w-full px-4 py-6 sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-4 xl:grid-cols-4 space-y-4 sm:space-y-0 rounded-b-xl'>

			<div className='col-span-2 md:col-span-1 xl:col-span-2 relative'>
				<label className='block text-xs text-blue-400 font-normal mb-1'>
					Seleccione el Patrimonio para Generar:
				</label>
				<input
					type='text'
					value={busquedaEmpresa}
					onChange={(e) => handleBusquedaChange(e.target.value)}
					onFocus={handleFocusEmpresa}
					onBlur={handleBlurEmpresa}
					placeholder='Buscar fideicomiso...'
					className='w-full h-[50px] px-4 border border-blue-200 rounded-[10px] text-sm text-blue-400 focus:outline-none focus:border-blue-200'
				/>
				{mostrarDropdown && (
					<div className='absolute z-10 w-full mt-1 bg-white border border-blue-200 rounded-[10px] shadow-lg max-h-[180px] overflow-y-auto'>
						<div
							onMouseDown={handleSelectTodos}
							className='px-4 py-3 text-sm text-blue-400 hover:bg-sky-50 cursor-pointer'
						>
							Todos
						</div>
						{empresasFiltradas.map((emp) => (
							<div
								key={emp.codemp}
								onMouseDown={() => handleSelectEmpresa(emp)}
								className='px-4 py-3 text-sm text-blue-400 hover:bg-sky-50 cursor-pointer'
							>
								{emp.codsubg.padStart(3, '0')} - {emp.nomemp}
							</div>
						))}
					</div>
				)}
			</div>

			<div className='col-span-2 md:col-span-1 xl:col-span-2 flex flex-col md:flex-row items-center justify-end gap-4 w-full'>
				<button className='w-full lg:w-[200px] h-12 btn-blue' type='submit'>
					<SearchIcon className='text-white text-[17px]' />
					<span className='block'>Buscar</span>
				</button>
			</div>

		</form>
	);

};
