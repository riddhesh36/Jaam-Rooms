import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    console.log("⏳ Testing database connection...");
    try {
        await prisma.$connect();
        console.log("✅ Successfully connected to database!");

        const userCount = await prisma.user.count();
        console.log(`📊 Current user count: ${userCount}`);

        console.log("✅ Database read test passed");
    } catch (error) {
        console.error("❌ Database connection failed:");
        console.error(error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
