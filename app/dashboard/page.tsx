import type { Metadata } from "next";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { Link2 } from "lucide-react";
import { auth } from "@clerk/nextjs/server";
import { LinkManager } from "@/components/dashboard/link-manager";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { listLinksForUser } from "@/data/links";

export const metadata: Metadata = {
  title: "Your links | Linkly",
  description: "Create and manage your Linkly short links.",
};

export default async function DashboardPage() {
  const { userId } = await auth.protect();
  const links = await listLinksForUser(userId);

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border/70 bg-card/70">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link aria-label="Linkly home" className="flex items-center gap-2.5" href="/">
            <span className="grid size-9 place-items-center rounded-xl bg-brand text-brand-foreground">
              <Link2 aria-hidden="true" className="size-[18px]" />
            </span>
            <span className="text-[19px] font-semibold tracking-[-0.06em]">linkly</span>
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              className={buttonVariants({
                variant: "ghost",
                className: "rounded-full px-4",
              })}
              href="/"
            >
              Home
            </Link>
            <UserButton />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col gap-9 px-5 py-10 sm:px-8 sm:py-14">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Your workspace</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">
            Link dashboard
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Create, organize, and update the short links associated with your account.
          </p>
        </div>

        <LinkManager
          links={links.map((link) => ({
            id: link.id,
            slug: link.slug,
            destinationUrl: link.destinationUrl,
            clickCount: link.clickCount,
            createdAtLabel: link.createdAt.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            }),
          }))}
        />
      </div>
    </main>
  );
}
