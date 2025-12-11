import { NextResponse } from "next/server";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { pusherServer } from "@/lib/pusher";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
    try {
        const session = await getKindeServerSession();
        const user = await session.getUser();

        if (!user) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const { roomId } = body;

        if (!roomId) {
            return new NextResponse("Room ID missing", { status: 400 });
        }

        // Fetch latest user data from DB to get the nickname
        let dbUser = await prisma.user.findUnique({ where: { id: user.id } });

        // Broadcast user join event
        const listenerData = {
            id: user.id,
            name: dbUser?.nickname || dbUser?.name || user.given_name || 'Anonymous',
            nickname: dbUser?.nickname || (user.given_name || 'fan').toLowerCase(),
            avatar: user.picture || undefined,
            isRealUser: true,
        };

        await pusherServer.trigger(roomId, 'presence:join', listenerData);

        return NextResponse.json(listenerData);
    } catch (error) {
        console.error("[ROOM_JOIN]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
