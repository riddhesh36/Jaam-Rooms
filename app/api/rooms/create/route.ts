
import { NextResponse } from "next/server";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
    try {
        constsession = await getKindeServerSession();
        const user = await session.getUser();

        if (!user || !user.id) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const { name, description, genre, jamLink, moods } = body;

        if (!name || !genre || !jamLink) {
            return new NextResponse("Missing required fields", { status: 400 });
        }

        // Ensure user exists in DB
        // We try to find the user first, if not exists we create them
        // This is important because the user might be creating a room for the first time
        const dbUser = await prisma.user.upsert({
            where: { id: user.id },
            update: {
                name: user.given_name ? `${user.given_name} ${user.family_name || ''}`.trim() : 'Anonymous',
                avatar: user.picture
            },
            create: {
                id: user.id,
                email: user.email || `${user.id}@placeholder.com`,
                name: user.given_name ? `${user.given_name} ${user.family_name || ''}`.trim() : 'Anonymous',
                avatar: user.picture
            }
        });

        const room = await prisma.room.create({
            data: {
                name,
                description,
                genre,
                creatorId: dbUser.id
            }
        });

        return NextResponse.json(room);
    } catch (error) {
        console.error("[ROOM_CREATE]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
