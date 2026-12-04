"use client";

import Image from "next/image";
import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function ProjectVideo({
  videoId,
  watchUrl,
  title,
  fallbackImage,
  labels,
}: {
  videoId: string;
  watchUrl: string;
  title: string;
  fallbackImage: string;
  labels: { play: string; directLink: string; error: string; fallback: string };
}) {
  const [playing, setPlaying] = useState(false);
  const [playerError, setPlayerError] = useState(false);
  const [usingLocalPoster, setUsingLocalPoster] = useState(false);

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-surface-muted shadow-lg shadow-foreground/[0.06]">
        {playing && !playerError ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            className="absolute inset-0 size-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            onError={() => setPlayerError(true)}
          />
        ) : (
          <div className="absolute inset-0">
            <Image
              src={playerError || usingLocalPoster ? fallbackImage : `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
              alt={playerError || usingLocalPoster ? labels.fallback : ""}
              fill
              sizes="(max-width: 1279px) 100vw, 1280px"
              className={cn("object-cover", !playerError && !usingLocalPoster && "brightness-[0.72]")}
              onError={() => {
                if (!usingLocalPoster) setUsingLocalPoster(true);
              }}
            />
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`${labels.play}: ${title}`}
              className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-foreground/10 text-background transition-colors hover:bg-foreground/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-ring"
            >
              <span className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-transform group-hover:scale-105 sm:size-20">
                <Play size={28} fill="currentColor" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-black/55 px-4 py-2 text-sm font-medium backdrop-blur-sm">{labels.play}</span>
            </button>
          </div>
        )}
      </div>

      {playerError && <p role="alert" className="mt-3 text-sm text-error">{labels.error}</p>}
      <div className="mt-4 flex justify-end">
        <ButtonLink href={watchUrl} target="_blank" rel="noreferrer" variant="ghost" size="sm">
          <ExternalLink size={15} aria-hidden="true" />{labels.directLink}
        </ButtonLink>
      </div>
    </div>
  );
}
