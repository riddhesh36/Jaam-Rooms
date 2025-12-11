
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const mockRooms = [
    {
        id: "1",
        name: "Chill Vibes Only",
        description: "Relax and unwind with smooth beats",
        genre: "Chill",
        creatorId: "user1",
        creatorName: "Alex"
    },
    {
        id: "2",
        name: "Party Central",
        description: "High energy tracks to keep you moving",
        genre: "Party",
        creatorId: "user2",
        creatorName: "Sam"
    },
    {
        id: "3",
        name: "Hip-Hop Sessions",
        description: "The best in hip-hop and rap",
        genre: "Hip-Hop",
        creatorId: "user3",
        creatorName: "Jordan"
    },
    {
        id: "4",
        name: "Lo-fi Study Beats",
        description: "Focus and study with ambient sounds",
        genre: "Lo-fi",
        creatorId: "user4",
        creatorName: "Taylor"
    },
    {
        id: "5",
        name: "Rock Legends",
        description: "Classic and modern rock hits",
        genre: "Rock",
        creatorId: "user5",
        creatorName: "Casey"
    },
    {
        id: "6",
        name: "Jazz Lounge",
        description: "Smooth jazz for sophisticated evenings",
        genre: "Jazz",
        creatorId: "user6",
        creatorName: "Morgan"
    }
];

async function main() {
    console.log("🌱 Starting seed...");

    for (const room of mockRooms) {
        // 1. Upsert the User (Creator)
        const user = await prisma.user.upsert({
            where: { id: room.creatorId },
            update: { name: room.creatorName },
            create: {
                id: room.creatorId,
                email: `${room.creatorId}@example.com`,
                name: room.creatorName,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${room.creatorName}`
            }
        });

        console.log(`👤 Upserted user: ${user.name}`);

        // 2. Upsert the Room
        const dbRoom = await prisma.room.upsert({
            where: { id: room.id },
            update: {},
            create: {
                id: room.id,
                name: room.name,
                description: room.description,
                genre: room.genre,
                creatorId: user.id
            }
        });

        console.log(`🏠 Upserted room: ${dbRoom.name}`);
    }

    console.log("✅ Seeding completed.");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
