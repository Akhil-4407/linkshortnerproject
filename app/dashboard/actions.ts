"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import {
  isReservedLinkSlug,
  MAX_LINK_SLUG_LENGTH,
  normalizeLinkSlug,
} from "@/lib/link-slug";
import {
  createLinkForUser,
  deleteLinkForUser,
  updateLinkForUser,
} from "@/data/links";

const destinationUrlSchema = z
  .string()
  .trim()
  .max(2048, "Destination URLs must be 2048 characters or fewer.")
  .url("Enter a valid destination URL.")
  .refine((value) => {
    const protocol = new URL(value).protocol;
    return protocol === "http:" || protocol === "https:";
  }, "Use an HTTP or HTTPS destination URL.");

const linkInputSchema = z
  .object({
    slug: z
      .string()
      .transform(normalizeLinkSlug)
      .pipe(
        z
          .string()
          .min(1, "Enter a slug for your short link.")
          .max(
            MAX_LINK_SLUG_LENGTH,
            `Slugs must be ${MAX_LINK_SLUG_LENGTH} characters or fewer.`,
          )
          .regex(
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            "Use letters, numbers, and single hyphens between words.",
          ),
      ),
    destinationUrl: destinationUrlSchema,
  })
  .strict();

const updateLinkInputSchema = linkInputSchema
  .extend({ id: z.number().int().positive() })
  .strict();

const deleteLinkInputSchema = z
  .object({ id: z.number().int().positive() })
  .strict();

type LinkActionResult =
  | { success: true }
  | { success: false; message: string };

function validationError(error: z.ZodError) {
  return error.issues[0]?.message ?? "Check the link details and try again.";
}

export async function createLink(input: {
  slug: string;
  destinationUrl: string;
}): Promise<LinkActionResult> {
  const { userId } = await auth.protect();
  const parsed = linkInputSchema.safeParse(input);

  if (!parsed.success) {
    return { success: false, message: validationError(parsed.error) };
  }

  if (isReservedLinkSlug(parsed.data.slug)) {
    return {
      success: false,
      message: "That slug is reserved. Choose a different one.",
    };
  }

  const created = await createLinkForUser({
    ...parsed.data,
    ownerId: userId,
  });

  if (!created) {
    return {
      success: false,
      message:
        "That slug is already taken. Slugs are shared across all accounts, so choose a different one.",
    };
  }

  revalidatePath("/dashboard");

  return { success: true };
}

export async function updateLink(input: {
  id: number;
  slug: string;
  destinationUrl: string;
}): Promise<LinkActionResult> {
  const { userId } = await auth.protect();
  const parsed = updateLinkInputSchema.safeParse(input);

  if (!parsed.success) {
    return { success: false, message: validationError(parsed.error) };
  }

  if (isReservedLinkSlug(parsed.data.slug)) {
    return {
      success: false,
      message: "That slug is reserved. Choose a different one.",
    };
  }

  const updatedLink = await updateLinkForUser({
    ...parsed.data,
    ownerId: userId,
  });

  if (updatedLink.status === "slug_taken") {
    return {
      success: false,
      message:
        "That slug is already taken. Slugs are shared across all accounts, so choose a different one.",
    };
  }

  if (updatedLink.status === "not_found") {
    return {
      success: false,
      message: "That link could not be found in your account.",
    };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteLink(input: {
  id: number;
}): Promise<LinkActionResult> {
  const { userId } = await auth.protect();
  const parsed = deleteLinkInputSchema.safeParse(input);

  if (!parsed.success) {
    return { success: false, message: "Choose a valid link to delete." };
  }

  const deleted = await deleteLinkForUser({
    id: parsed.data.id,
    ownerId: userId,
  });

  if (!deleted) {
    return {
      success: false,
      message: "That link could not be found in your account.",
    };
  }

  revalidatePath("/dashboard");
  return { success: true };
}
