import { NextResponse } from "next/server";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getKindeServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await session.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const prisma = (await import("@/lib/db")).prisma;

    // Fetch from DB to get nickname
    const dbUser = await prisma.user.findUnique({
      where: { id: user.id }
    });

    // Return combined data or DB data
    return NextResponse.json({
      ...user,
      ...dbUser, // Prioritize DB fields
      hasCompletedOnboarding: !!dbUser?.nickname
    });
  } catch (error) {
    console.error("[AUTH_ME]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

