import { AuthProvider } from "@global/providers/AuthProvider";
import { ScrollResetProvider } from "@global/providers/ScrollResetProvider";
import { getTokenFromCookie, getUserAuthCookie } from "@global/utils/cookies";
import { Aside } from "modules/navigation/components/Aside/Aside";
import { TopMenu } from "modules/navigation/components/TopMenu/TopMenu";
import FloatingIAButton from "modules/ia-coril/components/FloatingIAButton";
import FloatingStatusButton from "modules/status-coril/components/FloatingStatusButton";
import { redirect } from "next/navigation";

export default async function IntranetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const token = await getTokenFromCookie();
  const authCookie = await getUserAuthCookie();
  if (!token || !authCookie) redirect("/");

  return (
    <AuthProvider userAuth={authCookie}>
      <main className="h-screen w-screen overflow-hidden">
        <div className="flex flex-col h-full">
          <TopMenu />
          <div className="flex flex-1 overflow-hidden bg-[#F3F3FA]">
            <Aside />
            <div
              key="children"
              id="container-section"
              className="flex-1 overflow-y-auto bg-[#F3F3FA] pb-16 pt-[29px] px-[20px]"
            >
              <ScrollResetProvider />
              {children}
            </div>
          </div>
        </div>
      </main>
      <FloatingIAButton />
      <FloatingStatusButton />
    </AuthProvider>
  );
}
