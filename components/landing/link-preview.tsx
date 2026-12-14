"use client"

import { useState } from "react"
import { Check, Copy, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

const sampleUrl = "https://linkly.to/spring-launch"

export default function LinkPreview() {
  const [message, setMessage] = useState("")
  const [copied, setCopied] = useState(false)

  async function copySampleLink() {
    try {
      await navigator.clipboard.writeText(sampleUrl)
      setCopied(true)
      setMessage("Sample link copied.")
    } catch {
      setCopied(false)
      setMessage("Copy unavailable. Select the sample URL to copy it.")
    }
  }

  return (
    <div className="rounded-2xl border border-border/80 bg-card p-3.5 sm:p-4">
      <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
        Sample short link
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">linkly.to/spring-launch</p>
          <p className="mt-1 truncate text-[10px] text-muted-foreground">
            example.com/collections/spring-launch-2025
          </p>
        </div>
        <Button
          aria-label={copied ? "Sample link copied" : "Copy sample link"}
          className="shrink-0 rounded-full"
          onClick={copySampleLink}
          size="sm"
          variant="outline"
        >
          {copied ? (
            <Check aria-hidden="true" data-icon="inline-start" />
          ) : (
            <Copy aria-hidden="true" data-icon="inline-start" />
          )}
          {copied ? "Copied" : "Copy link"}
          {!copied && <ExternalLink aria-hidden="true" data-icon="inline-end" />}
        </Button>
      </div>
      <p aria-live="polite" className="sr-only">
        {message}
      </p>
    </div>
  )
}
