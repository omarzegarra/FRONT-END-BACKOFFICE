import { Box } from "@mui/material";

export default function SMVFondosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Box className="pt-[40px]">{children}</Box>;
}
