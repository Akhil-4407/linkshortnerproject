import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { linksTable } from "@/db/schema";

export function listLinksForUser(ownerId: string) {
  return getDb()
    .select()
    .from(linksTable)
    .where(eq(linksTable.ownerId, ownerId))
    .orderBy(desc(linksTable.createdAt));
}

export async function createLinkForUser(input: {
  ownerId: string;
  slug: string;
  destinationUrl: string;
}) {
  const [createdLink] = await getDb()
    .insert(linksTable)
    .values(input)
    .onConflictDoNothing({ target: linksTable.slug })
    .returning({ id: linksTable.id });

  return createdLink !== undefined;
}

export async function updateLinkForUser(input: {
  id: number;
  ownerId: string;
  slug: string;
  destinationUrl: string;
}) {
  try {
    const [updatedLink] = await getDb()
      .update(linksTable)
      .set({
        slug: input.slug,
        destinationUrl: input.destinationUrl,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(linksTable.id, input.id),
          eq(linksTable.ownerId, input.ownerId),
        ),
      )
      .returning({ id: linksTable.id });

    return updatedLink
      ? { status: "updated" as const }
      : { status: "not_found" as const };
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505" &&
      "constraint" in error &&
      error.constraint === "links_short_code_unique"
    ) {
      return { status: "slug_taken" as const };
    }

    throw error;
  }
}

export async function deleteLinkForUser(input: {
  id: number;
  ownerId: string;
}) {
  const [deletedLink] = await getDb()
    .delete(linksTable)
    .where(
      and(
        eq(linksTable.id, input.id),
        eq(linksTable.ownerId, input.ownerId),
      ),
    )
    .returning({ id: linksTable.id });

  return deletedLink !== undefined;
}

export async function getLinkDestinationByShortCode(
  shortCode: string,
): Promise<string | undefined> {
  const [link] = await getDb()
    .select({ destinationUrl: linksTable.destinationUrl })
    .from(linksTable)
    .where(eq(linksTable.slug, shortCode))
    .limit(1);

  return link?.destinationUrl;
}
