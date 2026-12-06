import { Suspense } from "react";
import Link from "next/link";
import PageShell, { SectionHeading } from "@/components/PageShell";
import SpaceImageCard from "@/components/SpaceImageCard";
import SearchBar from "@/components/SearchBar";
import LoadingState from "@/components/LoadingState";
import { EmptyState } from "@/components/EmptyState";
import { getApod, searchNasaImages } from "@/lib/nasa";
import { getLocalization } from "@/lib/localization";
import { searchHref, searchParam, type SearchParam } from "@/lib/searchParams";

export const revalidate = 3600;

const TOPICS = [
  { id: "nebula", query: "nebula" },
  { id: "galaxy", query: "spiral galaxy" },
  { id: "moon", query: "Apollo Moon surface" },
  { id: "mars", query: "Mars surface" }
] as const;

export function generateMetadata() {
  return { title: getLocalization().copy.images.title };
}

export default function ImagesPage({ searchParams }: { searchParams: { q?: SearchParam; topic?: SearchParam } }) {
  const { copy } = getLocalization();
  const query = searchParam(searchParams.q);
  const requestedTopic = searchParam(searchParams.topic);
  const topic = TOPICS.find(({ id }) => id === requestedTopic) ?? TOPICS[0];

  return (
    <PageShell>
      <SectionHeading
        as="h1"
        title={copy.images.title}
        action={<a href="#gallery" className="secondary-link">{copy.images.gallery} <span aria-hidden="true">↓</span></a>}
      />
      <div className="grid gap-9">
        <Suspense fallback={<LoadingState compact />}>
          <AstronomyPhoto />
        </Suspense>
        <section id="gallery">
          <SectionHeading title={copy.images.library} />
          <div className="search-panel">
            <SearchBar action="/images#gallery" defaultValue={query} placeholder={copy.images.searchPlaceholder} />
            <nav aria-label={copy.images.topicsLabel} className="filter-options">
              {TOPICS.map(({ id }) => (
                <Link
                  key={id}
                  href={searchHref("/images", { topic: id }) + "#gallery"}
                  prefetch={false}
                  aria-current={!query && topic.id === id ? "true" : undefined}
                  className="filter-chip"
                >
                  {copy.images.topics[id]}
                </Link>
              ))}
            </nav>
          </div>
          <Suspense key={query ?? topic.id} fallback={<LoadingState compact />}>
            <GalleryResults query={query ?? topic.query} customSearch={Boolean(query)} />
          </Suspense>
        </section>
      </div>
    </PageShell>
  );
}

async function AstronomyPhoto() {
  const { copy } = getLocalization();
  const { image, stale } = await getApod();

  if (!image) return <p className="source-notice">{copy.images.apodUnavailable}</p>;

  return (
    <section>
      <h2 className="eyebrow mb-3 text-cosmos-accent">{copy.images.pictureOfDay}</h2>
      {stale && <p className="mb-4 text-sm text-cosmos-warning">{copy.images.savedImage}</p>}
      <SpaceImageCard image={image} featured />
    </section>
  );
}

async function GalleryResults({ query, customSearch }: { query: string; customSearch: boolean }) {
  const { copy } = getLocalization();
  const gallery = await searchNasaImages(query, 9);

  if (gallery.images.length === 0) {
    return (
      <EmptyState
        title={gallery.error ? copy.images.libraryUnavailable : copy.images.noImages}
        message={gallery.error ? undefined : copy.images.searchHint}
        action={customSearch && <Link href="/images#gallery" className="secondary-link">{copy.images.clearSearch}</Link>}
      />
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {gallery.images.map((image) => <SpaceImageCard key={image.id} image={image} />)}
    </div>
  );
}
