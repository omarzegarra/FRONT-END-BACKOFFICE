import { removeSessionBackend } from "@global/utils/cookies";
import { NextResponse } from "next/server";

export async function POST() {
  await removeSessionBackend();
  return NextResponse.json({ message: "Ok" });
}