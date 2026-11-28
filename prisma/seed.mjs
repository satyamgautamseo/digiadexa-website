/**
 * One-time admin account setup script.
 * Usage on Hostinger / local terminal:
 *   ADMIN_EMAIL="admin@digiadexa.com" ADMIN_PASSWORD="your-strong-password" node prisma/seed.mjs
 *
 * Or interactive prompt if env vars are not passed.
 */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import readline from "node:readline";

const prisma = new PrismaClient();

function ask(question) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            rl.close();
            resolve(answer.trim());
        });
    });
}

async function main() {
    const email = process.env.ADMIN_EMAIL || (await ask("Admin email: "));
    const password = process.env.ADMIN_PASSWORD || (await ask("Admin password (min 8 chars): "));
    const name = process.env.ADMIN_NAME || "Digiadexa Admin";

    if (!email || !password || password.length < 8) {
        console.error("Error: Valid email and password (at least 8 characters) are required.");
        process.exit(1);
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = await prisma.admin.upsert({
        where: { email: email.toLowerCase() },
        update: { password: hashedPassword, name },
        create: {
            email: email.toLowerCase(),
            password: hashedPassword,
            name,
        },
    });

    console.log(`Admin account ready: ${admin.email} (id: ${admin.id})`);
}

main()
    .catch((err) => {
        console.error(err);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
