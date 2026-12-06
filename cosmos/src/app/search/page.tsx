import { Suspense } from "react";
import PageShell, { SectionHeading } from "@/components/PageShell";
import SearchBar from "@/components/SearchBar";
import NewsCard from "@/components/NewsCard";
import MissionCard from "@/components/MissionCard";
import LoadingState from "@/components/LoadingState";
import { EmptyState, SourceErrorNotice } from "@/components/EmptyState";
import { getAllNews } from "@/lib/news";
import { filterLocalizedNews } from "@/lib/japaneseNews";
import { MISSIONS } from "@/lib/missions";
import { getLocalization } from "@/lib/localization";
import { searchParam, type SearchParam } from "@/lib/searchParams";

export const revalidate = 300;
export function generateMetadata() {
  return { title: getLocalization().copy.common.search };
}

export default function SearchPage({ searchParams }: { searchParams: { q?: SearchParam } }) {
  const { copy } = getLocalization();
  const query = searchParam(searchParams.q);
  const term = query?.toLowerCase();
  const missionResults = term
    ? MISSIONS.filter((mission) => `${mission.name} ${mission.description} ${mission.ja.name} ${mission.ja.description}`.toLowerCase().includes(term))
    : [];

  return (
    <PageShell>
      <SectionHeading as="h1" title={copy.search.title} />
      <div className="search-panel">
        <SearchBar action="/search" defaultValue={query} />
      </div>

      {!query && <EmptyState title={copy.common.searchPlaceholder} message={copy.search.hint} />}

      {missionResults.length > 0 && (
        <section className="mb-10">
          <SectionHeading title={copy.nav.missions} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {missionResults.map((mission) => <MissionCard key={mission.slug} mission={mission} />)}
          </div>
        </section>
      )}

      {query && (
        <section>
          <SectionHeading title={copy.search.news} />
          <Suspense key={query} fallback={<LoadingState compact />}>
            <NewsMatches query={query} />
          </Suspense>
        </section>
      )}
    </PageShell>
  );
}

async function NewsMatches({ query }: { query: string }) {
  const { locale, copy } = getLocalization();
  const { items, errors } = await getAllNews();
  const matches = await filterLocalizedNews(items, { query }, locale);

  if (!items.length && errors.length) {
    return <EmptyState title={copy.home.feedsUnavailable} message={copy.home.checkBack} />;
  }

  return (
    <>
      <SourceErrorNotice errors={errors} />
      {matches.length > 0
        ? <div>{matches.map((item) => <NewsCard key={item.id} item={item} />)}</div>
        : <EmptyState title={copy.latest.noMatches} message={copy.latest.queryHint(query)} />}
    </>
  );
}
