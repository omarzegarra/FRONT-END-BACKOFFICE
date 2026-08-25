import {
  ChartIcon,
  CoinsIcon,
  EmptyWalletIcon,
  ProfileUserOutlineIcon,
  UserGroupIcon,
  WalletMoneyIcon,
} from "@global/icons";

export const ACCOUNT_TYPE = [
  {
    label: "Cuenta Personal",
    value: "1",
    icon: ProfileUserOutlineIcon,
    options: [
      {
        label: "Individual",
        value: "1",
      },
      {
        label: "Conjunta",
        value: "2",
      },
    ],
  },
  {
    label: "Cuenta Mancomunada",
    value: "2",
    icon: UserGroupIcon,
    options: [
      {
        label: "Mancomunada Y",
        value: "1",
      },
      {
        label: "Mancomunada Y/O",
        value: "2",
      },
      {
        label: "Mancomunada con Apoderado",
        value: "3",
      },
    ],
  },
];

export const ACCOUNT_TYPE_PATRIMONY = [
  {
    value: "1",
    label: "Fideicomisos",
    icon: EmptyWalletIcon,
  },
  {
    value: "2",
    label: "Fondo Inversión Of. Privada",
    icon: ChartIcon,
  },
  {
    value: "3",
    label: "Fondo Inversión Of. Pública",
    icon: CoinsIcon,
  },
  {
    value: "4",
    label: "Sucesión",
    icon: WalletMoneyIcon,
  },
];

export const ACCOUNT_TYPE_PATRIMONY_OPTIONS = [
  {
    value: "1",
    label: "Negociación Bursátil ",
  },
  {
    value: "2",
    label: "Negociación Extrabursátil"
  },
  {
    value: "3",
    label: "Aplicación Web"
  },
  {
    value: "4",
    label: "Mercado Extranjero"
  }
]
