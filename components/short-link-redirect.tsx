"use client";

import { useEffect, useRef } from "react";
import { recordShortLinkClick } from "@/app/[slug]/actions";

type ShortLinkRedirectProps = {
  destinationUrl: string;
  linkId: number;
};

export function ShortLinkRedirect({
  destinationUrl,
  linkId,
}: ShortLinkRedirectProps) {
  const trackingRef = useRef<{
    linkId: number;
    promise: Promise<void>;
  } | null>(null);

  useEffect(() => {
    let active = true;
    let tracking = trackingRef.current;

    if (!tracking || tracking.linkId !== linkId) {
      tracking = {
        linkId,
        promise: recordShortLinkClick({ linkId }).catch((error: unknown) => {
          console.error("Unable to record short-link click.", error);
        }),
      };
      trackingRef.current = tracking;
    }

    void tracking.promise.then(() => {
      if (active) {
        window.location.replace(destinationUrl);
      }
    });

    return () => {
      active = false;
    };
  }, [destinationUrl, linkId]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-center">
      <div className="flex flex-col gap-3">
        <p aria-live="polite" className="text-sm text-muted-foreground" role="status">
          Opening your short link…
        </p>
        <a
          className="text-sm font-medium underline underline-offset-4"
          href={destinationUrl}
        >
          Continue to destination
        </a>
      </div>
    </main>
  );
}
