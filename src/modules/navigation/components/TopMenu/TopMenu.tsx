"use client";

import Image from "next/image";
import {
  AddSquareIcon,
  ArrowDownIcon,
  AvatarIcon,
  CheckVerifiyIcon,
  MailIcon,
  ProfilePersonsIcon,
  RoundMenuIcon,
} from "../../../global/icons";
import { Box, Button, Typography } from "@mui/material";
import { asideStore } from "modules/navigation/store/useAsideStore";
import Link from "next/link";
import { UserMenu } from "../UserMenu/UserMenu";
import { useUserMenu } from "modules/navigation/hook/useUserMenu";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { usePathname, useRouter } from "next/navigation";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { BASE_INTRANET } from "@global/constants/enums";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";
import { useModalRelatedState } from "modules/customer-registration/modules/related-management/store/useModalRelatedState";

export const TopMenu = () => {
  const toggleSideMenu = asideStore((state) => state.toggleSideMenu);
  const fullname = useAuthStore((state) => state.fullname);
  const optionSelected = useNavigationStore(
    (state) => state.optionsSelected[0]
  );
  const setActionCardStore = useActionCardStore((state) => state.setActionCard);
  const onOpenModalRelated = useModalRelatedState((state) => state.openModal);
  const { toggleUserMenu, isUserMenuOpen, handleCloseUserMenu } = useUserMenu();
  const { resetAllInitialStores } = useSteps();

	const router = useRouter();
  const pathName = usePathname();

  const pathslash = pathName.split("/")

  const onNewClient = () => {
    setActionCardStore("register");
    resetAllInitialStores();
    router.push("/intranet/clientes/gestion-clientes/tipo-empresa")
  }

  return (
    <Box
      sx={{
        backgroundColor: "skyblue.50",
        display: "flex",
        alignItems: "center",
        paddingY: { xs: "13px", lg: "0" },
        // position: "sticky",
        // top: "0",
        // left: "0",
        zIndex: "101",
      }}
    >
      <Box
        sx={{
          width: "fit-content",
          paddingY: { xs: "0", lg: "18px" },
          flexGrow: { xs: 1, lg: 0 },
          paddingX: "21px",
        }}
      >
        <Link href="/intranet">
          <Image
            src="/imgs/logo-coril.png"
            alt="Coril logo"
            width={138}
            height={35}
            priority
          />
        </Link>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexGrow: { xs: 0, lg: 1 },
          padding: { xs: "0 21px 0 22px", lg: "0 41px 0 14px" },
          borderLeft: "1px solid",
          borderColor: "blue.100",
        }}
      >
        <Box
          sx={{
            display: { xs: "none", lg: "flex" },
            gap: "12px",
          }}
        >
          {(pathslash[3] === BASE_INTRANET.REGISTER_CARD || pathslash[3] === BASE_INTRANET.CARD_MANAGEMENT) && (
            <button
              type="button"
              className="bg-green-100 text-white rounded-[10px] py-4 px-7 font-medium text-sm h-11 flex justify-center items-center gap-2 disabled:bg-opacity-55"
							onClick={onNewClient}
              disabled={ (pathslash[3] === BASE_INTRANET.REGISTER_CARD || pathslash[3] === BASE_INTRANET.CARD_MANAGEMENT) && Boolean(pathslash[4])}
            >
              <AddSquareIcon />
              Nuevo Cliente
            </button>
          ) 
          }

          {(pathslash[3] === BASE_INTRANET.RELATED_MANAGEMENT || pathslash[3] === BASE_INTRANET.RELATED_MANAGEMENT) && (
            <button
              type="button"
              className="bg-green-100 text-white rounded-[10px] py-4 px-7 font-medium text-sm h-11 flex justify-center items-center gap-2 disabled:bg-opacity-55"
							onClick={() => onOpenModalRelated()}
            >
              <AddSquareIcon />
              Nuevo Vinculado
            </button>
          ) 
          }
        </Box>
        
        <Box
          sx={{
            display: { xs: "none", lg: "flex" },
            alignItems: "center",
          }}
        >
          <Box>
            <h3
              className="font-bold text-blue-300 truncate text-lg xl:text-2xl lg:max-w-52 xl:max-w-72 2xl:max-w-none"
            >
              {fullname}
            </h3>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "end",
              }}
            >
              <CheckVerifiyIcon />
              <Typography
                variant="h5"
                sx={{
                  color: "green.100",
                  fontSize: "12px",
                  fontWeight: "medium",
                  marginLeft: "11px",
                }}
              >
                Verificado
              </Typography>
            </Box>
          </Box>
          <AvatarIcon
            sx={{
              marginLeft: "20px",
              marginRight: "15px",
              fontSize: "44px",
            }}
          />
          <Button
            sx={{
              padding: "0",
              _hover: { bgColor: "none" },
              _focus: { bgColor: "none" },
              _active: { bgColor: "none" },
              bgColor: "transparent",
            }}
            onClick={toggleUserMenu}
          >
            <ArrowDownIcon sx={{ fontSize: "24px" }} />
          </Button>
        </Box>
        <Button
          sx={{
            display: { xs: "flex", lg: "none" },
            padding: "0",
            _hover: { bgColor: "none" },
            _focus: { bgColor: "none" },
            _active: { bgColor: "none" },
            bgColor: "transparent",
          }}
          onClick={toggleSideMenu}
        >
          <RoundMenuIcon sx={{ fontSize: "35px" }} />
        </Button>
      </Box>

      <UserMenu isUserMenuOpen={isUserMenuOpen} onClose={handleCloseUserMenu} />
    </Box>
  );
};
