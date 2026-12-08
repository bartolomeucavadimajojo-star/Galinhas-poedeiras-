import { cx } from "@/components/sales/Icons";

interface ManualCover3DProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

export function ManualCover3D({
  src,
  srcSet,
  sizes = "(max-width: 639px) 205px, 275px",
  alt,
  priority = false,
  className,
}: ManualCover3DProps) {
  return (
    <div className={cx("book-stage select-none", className)}>
      <div className="book-3d relative aspect-[3/4.24] w-full rounded-r-md rounded-l-[2px] bg-white">
        <div className="book-3d-spine" aria-hidden="true" />
        <div className="book-3d-pages" aria-hidden="true" />
        <img
          src={src}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          width={240}
          height={339}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="h-full w-full rounded-r-md rounded-l-[2px] object-cover"
        />
        <div
          className="book-3d-sheen pointer-events-none absolute inset-0 rounded-r-md"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/18 to-transparent"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

interface SmartphoneMockupProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  label?: string;
  className?: string;
}

export function SmartphoneMockup({
  src,
  srcSet,
  sizes = "(max-width: 639px) 220px, 250px",
  alt,
  label = "PDF no telemóvel",
  className,
}: SmartphoneMockupProps) {
  return (
    <div
      className={cx(
        "relative rounded-[1.5rem] border-[5px] border-[#141a16] bg-[#141a16] shadow-md",
        className,
      )}
    >
      <div className="mx-auto mb-1 mt-1 h-1 w-9 rounded-full bg-white/20" aria-hidden="true" />
      <div className="overflow-hidden rounded-[1.05rem] bg-white">
        <div className="flex items-center justify-between border-b border-border/60 bg-forest px-2.5 py-1 text-[9px] font-medium text-white/90">
          <span className="truncate">{label}</span>
          <span>PDF</span>
        </div>
        <img
          src={src}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          width={300}
          height={424}
          loading="lazy"
          decoding="async"
          className="aspect-[3/4.24] w-full object-cover object-top"
        />
      </div>
      <div className="mx-auto mt-1 h-1 w-10 rounded-full bg-white/25" aria-hidden="true" />
    </div>
  );
}

interface TabletMockupProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  caption?: string;
  className?: string;
}

export function TabletMockup({
  src,
  srcSet,
  sizes = "(max-width: 639px) 260px, 320px",
  alt,
  caption = "Leitura em tablet ou computador",
  className,
}: TabletMockupProps) {
  return (
    <div
      className={cx(
        "rounded-[1.25rem] border-[6px] border-[#18201b] bg-[#18201b] shadow-md",
        className,
      )}
    >
      <div className="overflow-hidden rounded-[0.7rem] bg-white">
        <div className="flex items-center justify-between border-b border-border bg-[#f2f4ef] px-3 py-1.5 text-[11px] font-medium text-muted-foreground">
          <span className="truncate">{caption}</span>
          <span className="text-forest">62 pág.</span>
        </div>
        <img
          src={src}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          width={300}
          height={424}
          loading="lazy"
          decoding="async"
          className="aspect-[3/4.15] w-full object-cover object-top"
        />
      </div>
    </div>
  );
}

interface OpenBookMockupProps {
  leftSrc: string;
  leftSrcSet?: string;
  leftAlt: string;
  rightSrc: string;
  rightSrcSet?: string;
  rightAlt: string;
  className?: string;
}

export function OpenBookMockup({
  leftSrc,
  leftSrcSet,
  leftAlt,
  rightSrc,
  rightSrcSet,
  rightAlt,
  className,
}: OpenBookMockupProps) {
  const spreadSizes = "(max-width: 639px) 46vw, (max-width: 1023px) 45vw, 310px";
  return (
    <div
      className={cx(
        "relative rounded-xl border border-forest/15 bg-forest p-2 shadow-sm sm:p-2.5",
        className,
      )}
    >
      <div className="relative grid grid-cols-2 overflow-hidden rounded-lg bg-white">
        <img
          src={leftSrc}
          srcSet={leftSrcSet}
          sizes={leftSrcSet ? spreadSizes : undefined}
          alt={leftAlt}
          width={300}
          height={424}
          loading="lazy"
          decoding="async"
          className="aspect-[3/4.24] w-full object-cover object-top"
        />
        <img
          src={rightSrc}
          srcSet={rightSrcSet}
          sizes={rightSrcSet ? spreadSizes : undefined}
          alt={rightAlt}
          width={300}
          height={424}
          loading="lazy"
          decoding="async"
          className="aspect-[3/4.24] w-full object-cover object-top"
        />
        <div
          className="open-book-gutter pointer-events-none absolute inset-y-0 left-1/2 w-8 -translate-x-1/2"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
