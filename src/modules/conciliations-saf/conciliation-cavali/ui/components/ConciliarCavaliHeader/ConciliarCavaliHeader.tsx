
import { ConciliarCavaliFilters } from './ConciliarCavaliFilters';
import { ConciliarCavaliTab } from './ConciliarCavaliTab';

export const ConciliarCavaliHeader = () => {
    return (
        <div className='bg-white rounded-[10px] w-full'>
            <ConciliarCavaliFilters />
            <ConciliarCavaliTab />
        </div>
    )
}
