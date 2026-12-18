import "server-only";
import { and, count, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { linkClicksTable, linksTable } from "@/db/schema";

function isDuplicateShortCodeError(error: unknown) {
  const seen = new Set<object>();
  let current = error;

  while (
    typeof current === "object" &&
    current !== null &&
    !seen.has(current)
  ) {
    seen.add(current);

    if (
      "code" in current &&
      current.code === "23505" &&
      "constraint" in current &&
      current.constraint === "links_short_code_unique"
    ) {
      return true;
    }

    current = "cause" in current ? current.cause : undefined;
  }

  return false;
}

export function listLinksForUser(ownerId: string) {
  return getDb()
    .select({
      id: linksTable.id,
      slug: linksTable.slug,
      destinationUrl: linksTable.destinationUrl,
      createdAt: linksTable.createdAt,
      clickCount: count(linkClicksTable.id),
    })
    .from(linksTable)
    .leftJoin(linkClicksTable, eq(linkClicksTable.linkId, linksTable.id))
    .where(eq(linksTable.ownerId, ownerId))
    .groupBy(linksTable.id)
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
    if (isDuplicateShortCodeError(error)) {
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

export async function getLinkForShortCode(
  shortCode: string,
): Promise<
  | {
      id: number;
      destinationUrl: string;
    }
  | undefined
> {
  const [link] = await getDb()
    .select({
      id: linksTable.id,
      destinationUrl: linksTable.destinationUrl,
    })
    .from(linksTable)
    .where(eq(linksTable.slug, shortCode))
    .limit(1);

  return link;
}

export async function recordLinkClickForId(linkId: number) {
  await getDb().insert(linkClicksTable).values({ linkId });
}
