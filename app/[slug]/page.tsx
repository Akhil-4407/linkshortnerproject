import { notFound } from "next/navigation";
import { z } from "zod";
import { ShortLinkRedirect } from "@/components/short-link-redirect";
import { getLinkForShortCode } from "@/data/links";

export const instant = false;

const shortCodeSchema = z.string().min(1).max(16);

export default async function ShortLinkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const parsedSlug = shortCodeSchema.safeParse(slug);

  if (!parsedSlug.success) {
    notFound();
  }

  const link = await getLinkForShortCode(parsedSlug.data);

  if (!link) {
    notFound();
  }

  let destination: URL;
  try {
    destination = new URL(link.destinationUrl);
  } catch (error) {
    console.error(`Invalid destination URL for short link "${slug}"`, error);
    throw new Error("Invalid short-link destination.");
  }

  if (destination.protocol !== "http:" && destination.protocol !== "https:") {
    console.error(`Unsupported destination protocol for short link "${slug}"`);
    throw new Error("Invalid short-link destination.");
  }

  return (
    <ShortLinkRedirect
      destinationUrl={destination.toString()}
      linkId={link.id}
    />
  );
}
