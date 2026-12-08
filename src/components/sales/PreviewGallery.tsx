import { useEffect, useRef, useState } from "react";

import { SmartphoneMockup, TabletMockup } from "@/components/sales/DeviceMockups";
import { cx } from "@/components/sales/cx";
import { BookIcon, CloseIcon, PhoneIcon, TabletIcon, ZoomIcon } from "@/components/sales/Icons";

export interface PreviewPageItem {
  id: string;
  label: string;
  pageTag: string;
  title: string;
  description: string;
  srcSm: string;
  srcLg: string;
  lgWidth: number;
  alt: string;
}

type ViewMode = "page" | "phone" | "tablet";

interface PreviewGalleryProps {
  pages: PreviewPageItem[];
}

export function PreviewGallery({ pages }: PreviewGalleryProps) {
  const [selectedId, setSelectedId] = useState<string>(pages[0]?.id ?? "capa");
  const [viewMode, setViewMode] = useState<ViewMode>("page");
  const [zoomOpen, setZoomOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const activePage = pages.find((page) => page.id === selectedId) ?? pages[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (zoomOpen && !dialog.open) {
      dialog.showModal();
    } else if (!zoomOpen && dialog.open) {
      dialog.close();
    }
  }, [zoomOpen]);

  if (!activePage) {
    return null;
  }

  const activeSrcSet = `${activePage.srcSm} 300w, ${activePage.srcLg} ${activePage.lgWidth}w`;

  return (
    <div className="space-y-5">
      {/* Selector row */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Amostras reais do manual"
        >
          {pages.map((page) => {
            const isSelected = page.id === activePage.id;
            return (
              <button
                key={page.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(page.id)}
                className={cx(
                  "shrink-0 cursor-pointer rounded-lg border px-3.5 py-2 text-left text-xs font-semibold transition-colors sm:text-sm",
                  isSelected
                    ? "border-forest bg-forest text-white"
                    : "border-border bg-card text-foreground hover:border-forest-mid/50 hover:bg-secondary/60",
                )}
              >
                {page.label}
              </button>
            );
          })}
        </div>

        {/* Device mode toggle */}
        <div
          className="inline-flex self-start rounded-lg border border-border bg-card p-1"
          role="group"
          aria-label="Modo de visualização"
        >
          <button
            type="button"
            onClick={() => setViewMode("page")}
            className={cx(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              viewMode === "page"
                ? "bg-forest text-white"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <BookIcon className="h-3.5 w-3.5" />
            Página
          </button>
          <button
            type="button"
            onClick={() => setViewMode("phone")}
            className={cx(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              viewMode === "phone"
                ? "bg-forest text-white"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <PhoneIcon className="h-3.5 w-3.5" />
            Telemóvel
          </button>
          <button
            type="button"
            onClick={() => setViewMode("tablet")}
            className={cx(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              viewMode === "tablet"
                ? "bg-forest text-white"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <TabletIcon className="h-3.5 w-3.5" />
            Tablet
          </button>
        </div>
      </div>

      {/* Main preview stage */}
      <div className="grid items-center gap-7 rounded-2xl border border-border bg-card p-4 sm:p-8 lg:grid-cols-12">
        <div className="flex justify-center lg:col-span-7">
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="group relative block max-w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            aria-label={`Ampliar pré-visualização: ${activePage.title}`}
          >
            {viewMode === "page" && (
              <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
                <img
                  src={activePage.srcSm}
                  srcSet={activeSrcSet}
                  sizes="(max-width: 639px) 84vw, 340px"
                  alt={activePage.alt}
                  width={300}
                  height={424}
                  loading="lazy"
                  decoding="async"
                  className="max-h-[440px] w-auto max-w-full object-contain"
                />
              </div>
            )}

            {viewMode === "phone" && (
              <SmartphoneMockup
                src={activePage.srcSm}
                srcSet={activeSrcSet}
                sizes="220px"
                alt={activePage.alt}
                label={activePage.label}
                className="w-[220px] sm:w-[250px]"
              />
            )}

            {viewMode === "tablet" && (
              <TabletMockup
                src={activePage.srcSm}
                srcSet={activeSrcSet}
                sizes="(max-width: 639px) 260px, 320px"
                alt={activePage.alt}
                caption={`${activePage.title} (${activePage.pageTag})`}
                className="w-[260px] sm:w-[320px]"
              />
            )}

            <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-forest-mid group-hover:underline">
              <ZoomIcon className="h-3.5 w-3.5" />
              Toque para ampliar esta amostra
            </span>
          </button>
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-forest-mid">
              Amostra real · {activePage.pageTag}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">
              {activePage.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {activePage.description}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {pages.map((page) => {
              const isSelected = page.id === activePage.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => setSelectedId(page.id)}
                  className={cx(
                    "cursor-pointer overflow-hidden rounded-lg border-2 bg-white transition-opacity",
                    isSelected
                      ? "border-forest opacity-100"
                      : "border-transparent opacity-75 hover:border-border hover:opacity-100",
                  )}
                  aria-label={`Ver ${page.label}`}
                >
                  <img
                    src={page.srcSm}
                    alt={page.label}
                    width={100}
                    height={141}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4.24] w-full object-cover object-top"
                  />
                </button>
              );
            })}
          </div>

          <p className="border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
            Imagens retiradas directamente do ficheiro PDF oficial (62 páginas). O manual completo é
            entregue apenas após a confirmação da compra na EscalePay.
          </p>
        </div>
      </div>

      {/* Native HTML <dialog> lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => setZoomOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setZoomOpen(false);
          }
        }}
        className="preview-dialog m-auto max-h-[92vh] w-[calc(100%-1.5rem)] max-w-xl rounded-2xl border border-border bg-card p-4 text-foreground shadow-xl sm:p-5"
        aria-labelledby="preview-dialog-title"
      >
        {zoomOpen && (
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4
                  id="preview-dialog-title"
                  className="font-display text-base font-semibold text-foreground sm:text-lg"
                >
                  {activePage.title} ({activePage.pageTag})
                </h4>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Pré-visualização reduzida de página real do manual digital em PDF.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-muted"
                aria-label="Fechar pré-visualização"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 flex justify-center overflow-hidden rounded-lg border border-border bg-white">
              <img
                src={activePage.srcLg}
                alt={activePage.alt}
                width={activePage.lgWidth}
                height={Math.round(activePage.lgWidth * 1.414)}
                decoding="async"
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
export default PreviewGallery;
