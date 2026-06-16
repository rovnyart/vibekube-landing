"use client";

import { useEffect, useState } from "react";
import { ArrowDownToLine, CheckCircle2, LoaderCircle, Sparkles } from "lucide-react";

type ReleaseAsset = {
  fileName: string;
  version: string;
  url: string;
  sizeLabel: string;
  lastModified: string | null;
};

type ReleaseResponse = {
  release: ReleaseAsset | null;
  error?: string;
};

export function DownloadButton() {
  const [release, setRelease] = useState<ReleaseAsset | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "unavailable">("loading");

  useEffect(() => {
    let isMounted = true;

    async function loadRelease() {
      try {
        const response = await fetch("/api/releases/latest", {
          cache: "no-store",
        });
        const data = (await response.json()) as ReleaseResponse;

        if (!isMounted) {
          return;
        }

        if (!response.ok || !data.release) {
          setState("unavailable");
          return;
        }

        setRelease(data.release);
        setState("ready");
      } catch {
        if (isMounted) {
          setState("unavailable");
        }
      }
    }

    loadRelease();

    return () => {
      isMounted = false;
    };
  }, []);

  if (state === "loading") {
    return (
      <button className="download-button" disabled>
        <LoaderCircle className="size-5 animate-spin" />
        Finding latest DMG
      </button>
    );
  }

  if (state === "unavailable" || !release) {
    return (
      <a className="download-button download-button-muted" href="#release-status">
        <Sparkles className="size-5" />
        Release warming up
      </a>
    );
  }

  return (
    <div className="download-stack">
      <a className="download-button" href={release.url}>
        <ArrowDownToLine className="size-5" />
        Download for macOS
      </a>
      <div className="release-meta" id="release-status">
        <CheckCircle2 className="size-4 text-emerald-300" />
        <span>
          Vibekube {release.version} · {release.sizeLabel} DMG
        </span>
      </div>
    </div>
  );
}
