import { removeTokenCookie } from "@global/utils/cookies";
import { NextResponse } from "next/server";

export async function POST() {
  await removeTokenCookie();
  return NextResponse.json({ message: "Logged out" });
}