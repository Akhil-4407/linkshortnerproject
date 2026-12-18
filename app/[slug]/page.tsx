import { notFound, redirect } from "next/navigation";
import { getLinkBySlug } from "@/data/links";

export default async function ShortLinkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const link = await getLinkBySlug(slug);

  if (!link) {
    notFound();
  }

  redirect(link.destinationUrl);
}
