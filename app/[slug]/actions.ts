"use server";

import { z } from "zod";
import { recordLinkClickForId } from "@/data/links";

const linkClickInputSchema = z
  .object({
    linkId: z.number().int().positive().max(2_147_483_647),
  })
  .strict();

// Public by design: short links must count visits from signed-out users.
export async function recordShortLinkClick(input: {
  linkId: number;
}): Promise<void> {
  const parsed = linkClickInputSchema.safeParse(input);

  if (!parsed.success) {
    throw new Error("Invalid short-link reference.");
  }

  await recordLinkClickForId(parsed.data.linkId);
}
