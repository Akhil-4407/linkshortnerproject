import 'server-only'

import { eq } from 'drizzle-orm'
import { getDb } from '@/db'
import { linksTable } from '@/db/schema'

export async function getLinkDestinationByShortCode(shortCode: string): Promise<string | undefined> {
  const [link] = await getDb()
    .select({ destinationUrl: linksTable.destinationUrl })
    .from(linksTable)
    .where(eq(linksTable.shortCode, shortCode))
    .limit(1)

  return link?.destinationUrl
}
