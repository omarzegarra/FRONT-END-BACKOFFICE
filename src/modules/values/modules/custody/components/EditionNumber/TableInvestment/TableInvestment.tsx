import { MessageEditIcon } from '@global/icons';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import {
  ICustodyLetter,
  IValuesCustodyLetter,
} from 'modules/values/interfaces/response/custody-letter.interface';
import { useSingleSelection } from '../../ModalEditNumber/useSingleSelection';

interface Props {
  nextStep: (values: IValuesCustodyLetter) => void;
  prevStep: () => void;
  data: ICustodyLetter;
}

export const TableInvestment = ({ nextStep, prevStep, data }: Props) => {
  const { selectedItem, handleSelect } =
    useSingleSelection<IValuesCustodyLetter>();

  return (
    <>
      <div className='flex items-center justify-center gap-x-5 mb-[21px] mt-[24px]'>
        <MessageEditIcon sx={{ color: '#292D32', fontSize: '24px' }} />
        <h3 className='modal-title'>
          Inversión
        </h3>
      </div>
      <TableContainer>
        <Table>
          <TableHead className='bg-skyblue-250'>
            <TableRow>
              <TableCell
                sx={{ fontWeight: '500' }}
                align='center'>
                Última edicion
              </TableCell>
              <TableCell
                sx={{ fontWeight: '500' }}
                align='center'>
                Memotécnico
              </TableCell>
              <TableCell
                sx={{ fontWeight: '500' }}
                align='center'>
                Número
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody className='bg-gray-150'>
            {data.values.map((item) => (
              <TableRow key={item.valueCode}>
                <TableCell
                  align='center'
                  className='border-none'>
                  <CustomCheckbox
                    checked={selectedItem?.valueCode === item.valueCode}
                    onChange={() => handleSelect(item)}
                  />
                  {item.dateConf1Value}
                </TableCell>
                <TableCell
                  align='center'
                  className='border-none'>
                  {item.memotechnical}
                </TableCell>
                <TableCell
                  align='center'
                  className='border-none'>
                  {item.isinValue}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <div className='grid grid-cols-1 mt-[40px] lg:gap-x-6 lg:grid-cols-2'>
        <button
          className='btn-white-blue h-[58px] !text-xl'
          onClick={prevStep}>
          Regresar
        </button>
        <button
          className='btn-blue h-[58px] !text-xl'
          onClick={() => nextStep(selectedItem)}
          disabled={selectedItem === null}>
          Editar
        </button>
      </div>
    </>
  );
};
