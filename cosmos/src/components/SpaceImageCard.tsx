import Image from "next/image";
import { formatLocalDate } from "@/lib/format";
import { getLocalization } from "@/lib/localization";
import type { SpaceImage } from "@/types/cosmos";

export default function SpaceImageCard({ image, featured = false }: { image: SpaceImage; featured?: boolean }) {
  const { locale, copy } = getLocalization();

  return (
    <article className={`motion-card image-card min-w-0 overflow-hidden rounded-2xl border border-cosmos-line ${featured ? "lg:grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]" : "grid grid-cols-1 grid-rows-[auto_1fr]"}`}>
      <div className={`relative aspect-[4/3] w-full bg-cosmos-inset ${featured ? "lg:aspect-auto lg:min-h-[22rem]" : ""}`}>
        {image.mediaType === "image" ? (
          <Image
            src={image.imageUrl}
            alt={image.alt ?? image.title}
            fill
            sizes={featured ? "(min-width: 1440px) 650px, (min-width: 1024px) 46vw, (min-width: 768px) 75vw, calc(100vw - 40px)" : "(min-width: 1440px) 362px, (min-width: 1024px) 26vw, (min-width: 768px) 36vw, (min-width: 640px) 47vw, calc(100vw - 40px)"}
            className={featured ? "object-contain" : "object-cover"}
            priority={featured}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-cosmos-muted">
            {copy.images.videoNotice}
          </div>
        )}
      </div>
      <div className={`min-w-0 p-5 [overflow-wrap:anywhere] ${featured ? "lg:flex lg:flex-col lg:items-start lg:justify-center lg:p-8" : "flex flex-col"}`}>
        <p className="eyebrow text-cosmos-accent">
          {featured && <>{image.source} &middot; </>}
          <time dateTime={image.date}>{formatLocalDate(image.date, locale)}</time>
        </p>
        <h3 className={featured ? "editorial-title lead-title mt-2" : "mt-2 font-display text-base font-medium leading-snug"}>{image.title}</h3>
        <p className={`mt-2 text-sm leading-relaxed text-cosmos-muted ${featured ? "line-clamp-6" : "line-clamp-3"}`}>{image.explanation}</p>
        <p className="mt-3 text-xs text-cosmos-muted">{copy.images.credit} &middot; {image.credit}</p>
        <div className={featured ? "mt-4" : "mt-auto pt-4"}>
          <a
            href={image.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-link"
          >
            {copy.images.readSource} <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </article>
  );
}
