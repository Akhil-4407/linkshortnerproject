import { getLinkDestinationByShortCode } from "@/data/links";
import { NextResponse } from "next/server";
import { z } from "zod";

const shortCodeSchema = z.string().min(1).max(16);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const parsedSlug = shortCodeSchema.safeParse(slug);

  if (!parsedSlug.success) {
    return new Response("Invalid short link", { status: 400 });
  }

  const destinationUrl = await getLinkDestinationByShortCode(parsedSlug.data);

  if (!destinationUrl) {
    return new Response("Short link not found", { status: 404 });
  }

  let destination: URL;
  try {
    destination = new URL(destinationUrl)
  } catch (error) {
    console.error(`Invalid destination URL for short link "${slug}"`, error);
    return new Response("Invalid redirect destination", { status: 500 });
  }

  if (destination.protocol !== "http:" && destination.protocol !== "https:") {
    console.error(`Unsupported destination protocol for short link "${slug}"`);
    return new Response("Invalid redirect destination", { status: 500 });
  }

  return NextResponse.redirect(destination, 307);
}
