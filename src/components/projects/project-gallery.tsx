"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useMemo } from "react";
import type { Locale } from "@/config/i18n";
import type { ProjectImage } from "@/types/project";

export function ProjectGallery({ images, locale, title, openImageLabel, labels, categoryLabels }: {
  images: readonly ProjectImage[];
  locale: Locale;
  title: string;
  openImageLabel: string;
  labels: { close: string; previous: string; next: string };
  categoryLabels: Record<ProjectImage["category"] | "all", string>;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectImage["category"] | "all">("all");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const categories = ["all", "frontoffice", "backoffice", "mobile"] as const;
  const filteredImages = useMemo(() => activeCategory === "all" ? images : images.filter((image) => image.category === activeCategory), [activeCategory, images]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || selectedIndex === null || dialog.open) return;
    dialog.showModal();
  }, [selectedIndex]);

  if (images.length === 0) return null;
  const selected = selectedIndex === null ? null : filteredImages[selectedIndex];
  const step = (delta: number) => setSelectedIndex((index) => index === null ? null : (index + delta + filteredImages.length) % filteredImages.length);
  const selectCategory = (category: ProjectImage["category"] | "all") => {
    if (dialogRef.current?.open) dialogRef.current.close();
    setSelectedIndex(null);
    setActiveCategory(category);
  };

  return (
    <section aria-label={title} className="space-y-5">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="flex flex-wrap gap-2" role="group" aria-label={title}>
        {categories.map((category) => <button key={category} type="button" aria-pressed={activeCategory === category} onClick={() => selectCategory(category)} className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${activeCategory === category ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface text-foreground hover:border-primary/40"}`}>{categoryLabels[category]}</button>)}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {filteredImages.map((image, index) => {
          const mobile = image.category === "mobile";
          return <figure key={image.src} className="overflow-hidden rounded-2xl border border-border bg-surface">
            <button type="button" onClick={() => setSelectedIndex(index)} aria-label={`${openImageLabel}: ${image.alt[locale]}`} style={{ aspectRatio: `${image.width} / ${image.height}` }} className={`group relative mx-auto block overflow-hidden bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring ${mobile ? "w-[min(100%,18rem)]" : "w-full"}`}>
              <Image src={image.src} alt={image.alt[locale]} fill sizes={mobile ? "(max-width: 639px) 55vw, 20rem" : "(max-width: 639px) 100vw, 50vw"} className="object-contain transition-transform duration-300 group-hover:scale-[1.02]" />
            </button>
            <figcaption className="flex flex-col gap-1 p-4 text-sm text-muted-foreground"><span>{image.alt[locale]}</span><span className="font-mono text-xs">{image.source}</span></figcaption>
          </figure>;
        })}
      </div>
      <dialog ref={dialogRef} aria-label={title} onClose={() => setSelectedIndex(null)} onCancel={() => setSelectedIndex(null)} className="m-auto max-h-[92dvh] max-w-[min(96vw,80rem)] overflow-visible rounded-2xl border border-border bg-surface p-0 text-foreground shadow-2xl backdrop:bg-black/80">
        {selected && <div className="relative flex max-h-[92dvh] min-w-[min(92vw,40rem)] flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3"><p className="text-sm font-medium">{selected.caption?.[locale] ?? selected.alt[locale]}</p><button type="button" onClick={() => dialogRef.current?.close()} aria-label={labels.close} className="inline-flex size-10 items-center justify-center rounded-lg hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><X size={18} aria-hidden="true" /></button></div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center"><Image src={selected.src} alt={selected.alt[locale]} width={selected.width} height={selected.height} sizes="(max-width: 639px) 92vw, 80vw" className="max-h-[78dvh] w-auto max-w-[92vw] object-contain" /></div>
          {filteredImages.length > 1 && <div className="flex justify-between border-t border-border p-3"><button type="button" onClick={() => step(-1)} aria-label={labels.previous} className="inline-flex size-10 items-center justify-center rounded-lg hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft size={18} aria-hidden="true" /></button><button type="button" onClick={() => step(1)} aria-label={labels.next} className="inline-flex size-10 items-center justify-center rounded-lg hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><ArrowRight size={18} aria-hidden="true" /></button></div>}
        </div>}
      </dialog>
    </section>
  );
}
