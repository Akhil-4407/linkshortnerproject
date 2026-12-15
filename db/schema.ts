import { index, integer, pgTable, timestamp, uniqueIndex, varchar } from "drizzle-orm/pg-core";

export const linksTable = pgTable(
  "links",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: varchar({ length: 255 }).notNull(),
    destinationUrl: varchar({ length: 2048 }).notNull(),
    shortCode: varchar({ length: 16 }).notNull(),
    createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("links_user_id_idx").on(table.userId),
    uniqueIndex("links_short_code_unique").on(table.shortCode),
  ],
);

export const linkClicksTable = pgTable(
  "link_clicks",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    linkId: integer()
      .notNull()
      .references(() => linksTable.id, { onDelete: "cascade" }),
    clickedAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("link_clicks_link_id_idx").on(table.linkId)],
);
