import { NextResponse } from "next/server";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { prisma } from "@/lib/db";
import { pusherServer } from "@/lib/pusher";

export async function POST(req: Request) {
    try {
        const session = await getKindeServerSession();
        const user = await session.getUser();

        if (!user || !user.id || !user.email) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const { roomId, content } = body;

        if (!roomId || !content) {
            return new NextResponse("Missing fields", { status: 400 });
        }

        // Ensure user exists in our DB (sync if needed)
        // In a production app, we'd sync on webhook, but for now we lazily sync
        let dbUser = await prisma.user.findUnique({
            where: { id: user.id }
        });

        if (!dbUser) {
            dbUser = await prisma.user.create({
                data: {
                    id: user.id,
                    email: user.email,
                    name: user.given_name ? `${user.given_name} ${user.family_name || ''}`.trim() : 'Anonymous',
                    nickname: (user.given_name || 'fan').toLowerCase() + "_" + Math.floor(Math.random() * 1000), // Default nickname if not set
                    avatar: user.picture
                }
            });
        }

        // Save message to database
        const message = await prisma.message.create({
            data: {
                content,
                roomId,
                userId: user.id
            },
            include: {
                user: true
            }
        });

        // Trigger Pusher event
        await pusherServer.trigger(roomId, 'chat:message', message);

        return NextResponse.json(message);
    } catch (error) {
        console.error('[CHAT_POST]', error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
