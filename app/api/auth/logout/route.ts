import { NextResponse } from "next/server";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

export async function GET(request: Request) {
  try {
    const { logout } = await getKindeServerSession(request);

    // Kinde returns a redirect response
    return logout();
  } catch (error) {
    console.error("Kinde Logout Error:", error);
    return NextResponse.json(
      { error: "Logout failed" },
      { status: 500 }
    );
  }
}
