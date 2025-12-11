
import { NextResponse } from "next/server";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
    try {
        const session = await getKindeServerSession();
        const user = await session.getUser();

        if (!user || !user.id) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const { nickname, name } = body;

        if (!nickname) {
            return new NextResponse("Nickname is required", { status: 400 });
        }

        // Upsert user with nickname
        const dbUser = await prisma.user.upsert({
            where: { id: user.id },
            update: {
                nickname: nickname,
                // We might as well update the name if it's passed or empty
                name: name || user.given_name || 'Anonymous'
            },
            create: {
                id: user.id,
                email: user.email || `${user.id}@placeholder.com`,
                name: name || user.given_name || 'Anonymous',
                nickname: nickname,
                avatar: user.picture
            }
        });

        return NextResponse.json(dbUser);
    } catch (error) {
        console.error("[USER_UPDATE]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
