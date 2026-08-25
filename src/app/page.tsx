import { getTokenFromCookie, getUserAuthCookie } from "@global/utils/cookies";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const token = await getTokenFromCookie();
  const authCookie = await getUserAuthCookie();

  if (authCookie) redirect("/intranet");
  debugger;
  redirect(process.env.NEXT_URL_LOGIN);
}
