import prisma from "@/lib/prisma";

export type RedirectEntity = "post" | "service" | "portfolio";

/**
 * Records a permanent slug redirect and collapses any existing chains
 * so old slugs always point directly to the latest slug.
 */
export async function recordSlugRedirect(
    entity: RedirectEntity,
    oldSlug: string,
    newSlug: string
): Promise<void> {
    if (!oldSlug || !newSlug || oldSlug === newSlug) return;

    try {
        // Collapse chains: any prior redirect pointing to oldSlug now points directly to newSlug
        await prisma.slugRedirect.updateMany({
            where: { entity, newSlug: oldSlug },
            data: { newSlug },
        });

        // Remove any stale redirect if newSlug was previously an oldSlug
        await prisma.slugRedirect.deleteMany({
            where: { entity, oldSlug: newSlug },
        });

        // Upsert the direct redirect from oldSlug -> newSlug
        await prisma.slugRedirect.upsert({
            where: { entity_oldSlug: { entity, oldSlug } },
            update: { newSlug },
            create: { entity, oldSlug, newSlug },
        });
    } catch (err) {
        console.error("Failed to record slug redirect:", err);
    }
}

/**
 * Looks up a permanent redirect target for an old slug,
 * verifying the destination record is currently published.
 */
export async function getPublishedRedirectTarget(
    entity: RedirectEntity,
    slug: string
): Promise<string | null> {
    try {
        const redirectRow = await prisma.slugRedirect.findUnique({
            where: { entity_oldSlug: { entity, oldSlug: slug } },
        });
        if (!redirectRow) return null;

        if (entity === "post") {
            const target = await prisma.post.findFirst({
                where: { slug: redirectRow.newSlug, status: "published" },
                select: { slug: true },
            });
            return target?.slug || null;
        }
        if (entity === "service") {
            const target = await prisma.service.findFirst({
                where: { slug: redirectRow.newSlug, status: "published" },
                select: { slug: true },
            });
            return target?.slug || null;
        }
        const target = await prisma.portfolioProject.findFirst({
            where: { slug: redirectRow.newSlug, status: "published" },
            select: { slug: true },
        });
        return target?.slug || null;
    } catch {
        return null;
    }
}
