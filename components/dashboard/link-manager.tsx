"use client";

import { useState, useTransition, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Link2, Pencil, Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createLink, deleteLink, updateLink } from "@/app/dashboard/actions";
import { normalizeLinkSlug } from "@/lib/link-slug";

type DashboardLink = {
  id: number;
  slug: string;
  destinationUrl: string;
  clickCount: number;
  createdAtLabel: string;
};

type LinkDetails = {
  slug: string;
  destinationUrl: string;
};

type LinkActionResult =
  | { success: true }
  | { success: false; message: string };

type LinkFormProps = {
  initialLink?: Pick<DashboardLink, "id" | "slug" | "destinationUrl">;
  submitLabel: string;
  pending: boolean;
  error?: string;
  onSubmit: (details: LinkDetails) => void;
  onCancel: () => void;
};

function LinkForm({
  initialLink,
  submitLabel,
  pending,
  error,
  onSubmit,
  onCancel,
}: LinkFormProps) {
  const [slug, setSlug] = useState(initialLink?.slug ?? "");
  const [destinationUrl, setDestinationUrl] = useState(
    initialLink?.destinationUrl ?? "",
  );
  const slugId = initialLink ? `edit-slug-${initialLink.id}` : "new-link-slug";
  const urlId = initialLink ? `edit-url-${initialLink.id}` : "new-link-url";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit({ slug: normalizeLinkSlug(slug), destinationUrl });
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor={slugId}>Custom slug</FieldLabel>
          <Input
            autoCapitalize="none"
            autoComplete="off"
            id={slugId}
            maxLength={16}
            onChange={(event) => setSlug(event.target.value)}
            placeholder="my-custom-link"
            required
            spellCheck={false}
            type="text"
            value={slug}
          />
          <FieldDescription>
            Short link: /{normalizeLinkSlug(slug) || "your-slug"}. Spaces and
            underscores become hyphens. Slugs are unique across all accounts.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor={urlId}>Destination URL</FieldLabel>
          <Input
            autoComplete="url"
            id={urlId}
            maxLength={2048}
            onChange={(event) => setDestinationUrl(event.target.value)}
            placeholder="https://example.com/my-page"
            required
            type="url"
            value={destinationUrl}
          />
          <FieldDescription>
            Use a complete URL beginning with https:// or http://.
          </FieldDescription>
        </Field>
      </FieldGroup>
      {error ? <FieldError>{error}</FieldError> : null}
      <div className="flex flex-wrap justify-end gap-2">
        <Button onClick={onCancel} type="button" variant="outline">
          Cancel
        </Button>
        <Button disabled={pending} type="submit">
          {pending ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}

function getLinkName(destinationUrl: string) {
  try {
    return new URL(destinationUrl).hostname.replace(/^www\./, "");
  } catch {
    return destinationUrl;
  }
}

function isActionError(result: LinkActionResult): result is { success: false; message: string } {
  return !result.success;
}

export function LinkManager({ links }: { links: DashboardLink[] }) {
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [confirmingDeleteId, setConfirmingDeleteId] = useState<number | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [createError, setCreateError] = useState<string>();
  const [editError, setEditError] = useState<string>();
  const [deleteError, setDeleteError] = useState<string>();
  const [copyMessage, setCopyMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleCreate(details: LinkDetails) {
    setCreateError(undefined);
    startTransition(async () => {
      const result = await createLink(details);
      if (isActionError(result)) {
        setCreateError(result.message);
        return;
      }

      setIsCreating(false);
    });
  }

  function handleUpdate(id: number, details: LinkDetails) {
    setEditError(undefined);
    startTransition(async () => {
      const result = await updateLink({ id, ...details });
      if (isActionError(result)) {
        setEditError(result.message);
        return;
      }

      setEditingId(null);
    });
  }

  function handleDelete(id: number) {
    setDeleteError(undefined);
    startTransition(async () => {
      const result = await deleteLink({ id });
      if (isActionError(result)) {
        setDeleteError(result.message);
        return;
      }

      setConfirmingDeleteId(null);
    });
  }

  async function copyShortLink(slug: string) {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/${slug}`);
      setCopiedSlug(slug);
      setCopyMessage("Short link copied to clipboard.");
    } catch {
      setCopiedSlug(null);
      setCopyMessage(
        "Copy is unavailable in this browser. Select the short link text to copy it.",
      );
    }
  }

  return (
    <section aria-labelledby="links-heading" className="flex flex-col gap-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold tracking-tight" id="links-heading">
              Your links
            </h2>
            <Badge variant="secondary">{links.length}</Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Short links you create are saved to your account.
          </p>
        </div>
        <Button
          onClick={() => {
            setIsCreating((current) => !current);
            setCreateError(undefined);
          }}
        >
          <Plus aria-hidden="true" data-icon="inline-start" />
          {isCreating ? "Close form" : "Create link"}
        </Button>
      </div>

      <p aria-live="polite" className="sr-only">
        {copyMessage}
      </p>

      {isCreating ? (
        <Card>
          <CardHeader>
            <CardTitle>Create a short link</CardTitle>
            <CardDescription>
              Choose a custom slug and add the destination URL.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LinkForm
              error={createError}
              onCancel={() => {
                setIsCreating(false);
                setCreateError(undefined);
              }}
              onSubmit={handleCreate}
              pending={isPending}
              submitLabel="Create link"
            />
          </CardContent>
        </Card>
      ) : null}

      {links.length === 0 ? (
        <Card>
          <CardContent>
            <Empty className="min-h-64">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Link2 aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>No links yet</EmptyTitle>
                <EmptyDescription>
                  Create your first short link to keep it ready to share.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  onClick={() => setIsCreating(true)}
                  variant="outline"
                >
                  <Plus aria-hidden="true" data-icon="inline-start" />
                  Create your first link
                </Button>
              </EmptyContent>
            </Empty>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {links.map((link) => (
            <Card key={link.id}>
              <CardHeader className="gap-3 sm:grid-cols-[1fr_auto]">
                <div className="min-w-0">
                  <CardTitle className="truncate">
                    {getLinkName(link.destinationUrl)}
                  </CardTitle>
                  <CardDescription className="mt-1 break-all">
                    {link.destinationUrl}
                  </CardDescription>
                </div>
                <CardAction className="flex flex-col items-end gap-2">
                  <Badge variant="outline">Created {link.createdAtLabel}</Badge>
                  <Badge variant="secondary">
                    {link.clickCount} {link.clickCount === 1 ? "click" : "clicks"}
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-4 rounded-xl border bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Short link</p>
                    <a
                      className="mt-1 inline-flex max-w-full items-center gap-1.5 truncate font-medium text-foreground underline-offset-4 hover:underline"
                      href={`/${link.slug}`}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <span className="truncate">/{link.slug}</span>
                      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                    </a>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      aria-label={copiedSlug === link.slug ? "Short link copied" : "Copy short link"}
                      onClick={() => void copyShortLink(link.slug)}
                      size="sm"
                      variant="outline"
                    >
                      {copiedSlug === link.slug ? (
                        <Check aria-hidden="true" data-icon="inline-start" />
                      ) : (
                        <Copy aria-hidden="true" data-icon="inline-start" />
                      )}
                      {copiedSlug === link.slug ? "Copied" : "Copy"}
                    </Button>
                    <Button
                      onClick={() => {
                        setEditingId((current) => current === link.id ? null : link.id);
                        setEditError(undefined);
                        setConfirmingDeleteId(null);
                      }}
                      size="sm"
                      variant="outline"
                    >
                      <Pencil aria-hidden="true" data-icon="inline-start" />
                      Edit
                    </Button>
                    <Button
                      onClick={() => {
                        setConfirmingDeleteId((current) =>
                          current === link.id ? null : link.id,
                        );
                        setDeleteError(undefined);
                        setEditingId(null);
                      }}
                      size="sm"
                      variant="destructive"
                    >
                      <Trash2 aria-hidden="true" data-icon="inline-start" />
                      Delete
                    </Button>
                  </div>
                </div>

                {editingId === link.id ? (
                  <div className="rounded-xl border p-4">
                    <h3 className="mb-4 font-medium">Edit link</h3>
                    <LinkForm
                      error={editError}
                      initialLink={link}
                      key={link.id}
                      onCancel={() => {
                        setEditingId(null);
                        setEditError(undefined);
                      }}
                      onSubmit={(details) => handleUpdate(link.id, details)}
                      pending={isPending}
                      submitLabel="Save changes"
                    />
                  </div>
                ) : null}

                {confirmingDeleteId === link.id ? (
                  <div className="flex flex-col gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-medium">Delete this link?</p>
                      <p className="text-sm text-muted-foreground">
                        The short URL will stop redirecting.
                      </p>
                      {deleteError ? (
                        <p className="mt-2 text-sm text-destructive" role="alert">
                          {deleteError}
                        </p>
                      ) : null}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        disabled={isPending}
                        onClick={() => setConfirmingDeleteId(null)}
                        size="sm"
                        type="button"
                        variant="outline"
                      >
                        Cancel
                      </Button>
                      <Button
                        disabled={isPending}
                        onClick={() => handleDelete(link.id)}
                        size="sm"
                        type="button"
                        variant="destructive"
                      >
                        {isPending ? "Deleting..." : "Delete link"}
                      </Button>
                    </div>
                  </div>
                ) : null}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
