import { AccountSupervisorIcon, UserGroupIcon } from '@global/icons';
import { ProfileUserOutlineIcon } from '../../../../global/icons/ProfileUserOutlineIcon';

export const PERSON_TYPE = [
  {
    code: "1",
    description: "Persona natural",
    icon: ProfileUserOutlineIcon
  },
  {
    code: "2",
    description: "Persona juridica",
    icon: UserGroupIcon
  },
  {
    code: "3",
    description: "Patrimonio Autónomo",
    icon: AccountSupervisorIcon
  }
]