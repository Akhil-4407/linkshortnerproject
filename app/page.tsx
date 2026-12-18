import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Link2,
  MousePointer2,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react"
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs"
import Link from "next/link"
import { Suspense } from "react"
import { buttonVariants } from "@/components/ui/button"
import LinkPreview from "@/components/landing/link-preview"
import { ThemeToggle } from "@/components/theme-toggle"

const features = [
  {
    icon: Link2,
    title: "Short links, your style",
    description:
      "Turn long, unwieldy URLs into clean links that are easy to remember and even easier to share.",
    label: "Make it yours",
  },
  {
    icon: BarChart3,
    title: "Know what’s working",
    description:
      "See how people interact with your links and learn which channels are bringing them your way.",
    label: "See the signal",
  },
  {
    icon: ShieldCheck,
    title: "Built for peace of mind",
    description:
      "Keep your links organized in one place, ready whenever you need to share them again.",
    label: "Stay in control",
  },
]

const steps = [
  {
    number: "01",
    title: "Drop in your URL",
    description: "Start with any long link you want to make more shareable.",
  },
  {
    number: "02",
    title: "Make it yours",
    description: "Give your link a name that’s easy to recognize and remember.",
  },
  {
    number: "03",
    title: "Share it everywhere",
    description: "Post it, send it, or add it to your next campaign.",
  },
]

const faqs = [
  {
    question: "What is Linkly?",
    answer:
      "Linkly is a simple home for shorter, more useful links. Create a link that’s easier to share, then keep your links together as you grow.",
  },
  {
    question: "Who is it for?",
    answer:
      "Anyone who shares links: creators, small teams, marketers, and people who just want a cleaner URL.",
  },
  {
    question: "How do I get started?",
    answer:
      "Create an account to get started. Once you’re signed in, you can explore the tools available for your account.",
  },
]

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Linkly home">
            <span className="grid size-9 place-items-center rounded-xl bg-brand text-brand-foreground shadow-sm">
              <Link2 aria-hidden="true" className="size-[18px]" />
            </span>
            <span className="text-[19px] font-semibold tracking-[-0.06em]">linkly</span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            <Link
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              href="#features"
            >
              Features
            </Link>
            <Link
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              href="#how-it-works"
            >
              How it works
            </Link>
            <Link
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              href="#faq"
            >
              FAQ
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Suspense
              fallback={
                <span className="hidden h-9 w-20 rounded-full bg-muted sm:block" aria-hidden="true" />
              }
            >
              <Show when="signed-out">
                <SignInButton>
                  <button
                    className={buttonVariants({
                      variant: "ghost",
                      className: "hidden rounded-full px-4 sm:inline-flex",
                    })}
                  >
                    Log in
                  </button>
                </SignInButton>
                <SignUpButton>
                  <button
                    className={buttonVariants({
                      className: "h-10 rounded-full px-4 sm:px-5",
                    })}
                  >
                    Get started
                    <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
                  </button>
                </SignUpButton>
              </Show>
              <Show when="signed-in">
                <div className="flex items-center gap-2.5">
                  <Link
                    className={buttonVariants({
                      variant: "ghost",
                      className: "rounded-full px-4",
                    })}
                    href="/dashboard"
                  >
                    Dashboard
                  </Link>
                  <UserButton />
                </div>
              </Show>
            </Suspense>
          </div>
        </div>
      </header>

      <main>
        <section className="relative isolate overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_28%,color-mix(in_oklch,var(--brand)_22%,transparent),transparent_35%)]"
          />
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28 lg:pt-24">
            <div className="max-w-2xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-medium text-muted-foreground shadow-sm">
                <span className="size-2 rounded-full bg-brand" />
                A little link goes a long way
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </div>
              <h1 className="max-w-[680px] text-5xl font-semibold leading-[1.04] tracking-[-0.065em] sm:text-6xl lg:text-[76px]">
                Make every link
                <span className="relative mt-1 block w-fit">
                  go further
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 -z-10 h-3 w-full -rotate-1 rounded-full bg-brand sm:h-4"
                  />
                  <span className="ml-2 align-top text-brand-foreground">.</span>
                </span>
              </h1>
              <p className="mt-7 max-w-[500px] text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                Long links have a way of getting in the way. Make them short, memorable, and ready
                for wherever your next big idea takes you.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Suspense
                  fallback={
                    <span className="h-11 w-40 animate-pulse rounded-full bg-muted" aria-hidden="true" />
                  }
                >
                  <SignUpButton>
                    <button
                      className={buttonVariants({
                        size: "lg",
                        className: "h-12 rounded-full px-6 text-sm",
                      })}
                    >
                      Create your account
                      <ArrowRight aria-hidden="true" data-icon="inline-end" />
                    </button>
                  </SignUpButton>
                </Suspense>
                <Link
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className: "h-12 rounded-full px-6 text-sm",
                  })}
                  href="#how-it-works"
                >
                  See how it works
                  <ArrowDown aria-hidden="true" data-icon="inline-end" />
                </Link>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <Zap aria-hidden="true" className="size-3.5 text-foreground" />
                  Ready in a few clicks
                </span>
                <span className="hidden size-1 rounded-full bg-border sm:block" />
                <span className="inline-flex items-center gap-2">
                  <MousePointer2 aria-hidden="true" className="size-3.5 text-foreground" />
                  Made for sharing
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-8 size-24 rounded-full border border-brand/70 sm:-right-8 sm:size-32"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-8 -left-7 size-20 rounded-full bg-brand/50 blur-2xl sm:-left-12 sm:size-32"
              />
              <div className="relative rotate-[1deg] rounded-[30px] border border-border/80 bg-card/80 p-2.5 shadow-[0_30px_90px_-40px_oklch(0.16_0.02_160_/_0.38)] backdrop-blur-sm sm:p-4">
                <div className="overflow-hidden rounded-[22px] border border-border/80 bg-background">
                  <div className="flex items-center justify-between border-b border-border/70 px-4 py-3.5 sm:px-5">
                    <div className="flex items-center gap-2">
                      <span className="grid size-7 place-items-center rounded-lg bg-brand text-brand-foreground">
                        <Link2 aria-hidden="true" className="size-3.5" />
                      </span>
                      <span className="text-xs font-semibold tracking-tight">Your link space</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/35 px-2.5 py-1 text-[10px] font-medium text-foreground">
                      <span className="size-1.5 rounded-full bg-foreground" />
                      SAMPLE
                    </span>
                  </div>
                  <div className="p-4 sm:p-6">
                    <div className="mb-4 flex items-end justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">A link worth sharing</p>
                        <p className="mt-1 text-lg font-semibold tracking-tight">Spring launch</p>
                      </div>
                      <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-medium text-secondary-foreground">
                        Just now
                      </span>
                    </div>
                    <LinkPreview />
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-border/80 bg-card p-3.5 sm:p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] text-muted-foreground">Clicks over time</span>
                          <BarChart3 aria-hidden="true" className="size-3.5 text-muted-foreground" />
                        </div>
                        <div
                          aria-label="Sample clicks over the last seven days"
                          className="mt-4 flex h-12 items-end gap-1.5"
                          role="img"
                        >
                          {[36, 56, 42, 74, 52, 88, 66, 100, 72, 84, 58, 94].map(
                            (height, index) => (
                              <span
                                key={index}
                                className={`flex-1 rounded-t-sm ${
                                  index === 7 ? "bg-brand" : "bg-primary/10"
                                }`}
                                style={{ height: `${height}%` }}
                              />
                            ),
                          )}
                        </div>
                        <p className="mt-2 text-[10px] text-muted-foreground">A clearer view of every share</p>
                      </div>
                      <div className="flex flex-col justify-between rounded-2xl bg-brand p-3.5 sm:p-4">
                        <Sparkles aria-hidden="true" className="size-4 text-brand-foreground" />
                        <div>
                          <p className="text-xs font-semibold text-brand-foreground">Small link.</p>
                          <p className="text-xs text-brand-foreground/75">Big possibilities.</p>
                        </div>
                        <span className="mt-2 h-1 w-10 rounded-full bg-brand-foreground/20">
                          <span className="block h-full w-7 rounded-full bg-brand-foreground" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 right-4 hidden items-center gap-2.5 rounded-2xl border border-border/70 bg-card px-4 py-3 shadow-xl sm:flex">
                <span className="grid size-9 place-items-center rounded-xl bg-brand">
                  <Sparkles aria-hidden="true" className="size-4 text-brand-foreground" />
                </span>
                <span>
                  <span className="block text-xs font-semibold">One less long URL</span>
                  <span className="block text-[10px] text-muted-foreground">That’s a good start.</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border/70 bg-card/70">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 sm:px-8 md:flex-row">
            <p className="text-center text-sm text-muted-foreground md:text-left">
              One clean link can go a lot of places.
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {["Your bio", "Campaigns", "Messages", "Everywhere"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28" id="features">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              More than a shorter URL
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] sm:text-5xl">
              A small link can do a lot.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              The little details add up. Linkly helps make sharing feel a little more effortless.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description, label }, index) => (
              <article
                className="group rounded-[24px] border border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-[0_20px_50px_-35px_oklch(0.16_0.02_160_/_0.4)] sm:p-7"
                key={title}
              >
                <div
                  className={`grid size-12 place-items-center rounded-2xl ${
                    index === 1 ? "bg-secondary" : "bg-brand/55"
                  }`}
                >
                  <Icon aria-hidden="true" className="size-5 text-foreground" />
                </div>
                <p className="mt-8 text-xs font-medium text-muted-foreground">{label}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-6 size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-border/70 bg-card/60" id="how-it-works">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="max-w-md">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Three simple steps
              </span>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.055em] sm:text-5xl">
                From too long to just right.
              </h2>
              <p className="mt-5 text-base leading-7 text-muted-foreground">
                A better link doesn’t need a complicated setup. Get yours ready and get back to
                what you wanted to share.
              </p>
              <Link
                href="#faq"
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
              >
                A few things you might be wondering
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="divide-y divide-border/80">
              {steps.map((step) => (
                <article className="grid gap-3 py-6 first:pt-0 last:pb-0 sm:grid-cols-[76px_1fr] sm:gap-5" key={step.number}>
                  <span className="font-mono text-xs text-muted-foreground">{step.number}</span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28" id="faq">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Good questions
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">
                The short version.
              </h2>
            </div>
            <div className="divide-y divide-border">
              {faqs.map((faq) => (
                <details className="group py-5 first:pt-0" key={faq.question}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium marker:content-none">
                    {faq.question}
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-transform group-open:rotate-45">
                      <span aria-hidden="true" className="text-lg leading-none">+</span>
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-1 pt-3 text-sm leading-6 text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-foreground px-6 py-14 text-background sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-24 size-72 rounded-full border border-background/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-12 size-52 rounded-full border border-background/10"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-background/15 px-3 py-1.5 text-xs text-background/70">
                  <span className="size-1.5 rounded-full bg-brand" />
                  Ready when you are
                </div>
                <h2 className="mt-5 text-3xl font-semibold tracking-[-0.055em] sm:text-5xl">
                  Give your next link a little more room.
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-6 text-background/65 sm:text-base">
                  Start with one link. See where it takes you.
                </p>
              </div>
              <Suspense
                fallback={
                  <span className="h-12 w-44 animate-pulse rounded-full bg-background/10" aria-hidden="true" />
                }
              >
                <SignUpButton>
                  <button
                    className={buttonVariants({
                      size: "lg",
                      className:
                        "h-12 shrink-0 rounded-full bg-brand px-6 text-brand-foreground hover:bg-brand/85",
                    })}
                  >
                    Get started
                    <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
                  </button>
                </SignUpButton>
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:px-8 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="flex w-fit items-center gap-2 font-semibold tracking-[-0.05em]">
            <span className="grid size-7 place-items-center rounded-lg bg-brand text-brand-foreground">
              <Link2 aria-hidden="true" className="size-3.5" />
            </span>
            linkly
          </Link>
          <p className="text-xs text-muted-foreground">
            Short links for all the places life takes you.
          </p>
          <p className="text-xs text-muted-foreground">© Linkly. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
