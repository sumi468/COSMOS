import { Suspense } from "react";
import Link from "next/link";
import PageShell, { SectionHeading } from "@/components/PageShell";
import NewsCard from "@/components/NewsCard";
import FilterBar from "@/components/FilterBar";
import SearchBar from "@/components/SearchBar";
import LoadingState from "@/components/LoadingState";
import UpdatedBadge from "@/components/UpdatedBadge";
import { SourceErrorNotice, EmptyState } from "@/components/EmptyState";
import { ALL_CATEGORIES, getAllNews } from "@/lib/news";
import { filterLocalizedNews } from "@/lib/japaneseNews";
import { getLocalization } from "@/lib/localization";
import { searchHref, searchParam, type SearchParam } from "@/lib/searchParams";
import type { Agency, FetchResult, NewsCategory, NewsItem } from "@/types/cosmos";

export const revalidate = 300;

const PAGE_SIZE = 12;

type Filters = { source?: Agency; category?: NewsCategory; query?: string };

export function generateMetadata() {
  return { title: getLocalization().copy.nav.latest };
}

export default function LatestPage({
  searchParams
}: {
  searchParams: { source?: SearchParam; category?: SearchParam; q?: SearchParam; page?: SearchParam };
}) {
  const { copy } = getLocalization();
  const selectedSource = searchParam(searchParams.source);
  const source = selectedSource === "NASA" || selectedSource === "JAXA" ? selectedSource : undefined;
  const category = ALL_CATEGORIES.find((value) => value === searchParam(searchParams.category));
  const query = searchParam(searchParams.q);
  const page = Number(searchParam(searchParams.page));
  const requestedPage = Number.isSafeInteger(page) && page > 0 ? page : 1;
  const news = getAllNews();

  return (
    <PageShell>
      <SectionHeading
        as="h1"
        eyebrow={copy.nav.latest}
        title={copy.latest.title}
        action={<Suspense fallback={null}><NewsUpdated news={news} /></Suspense>}
      />
      <div className="search-panel">
        <SearchBar action="/latest" defaultValue={query} placeholder={copy.latest.searchPlaceholder} fields={{ source, category }} />
        <FilterBar source={source} category={category} query={query} />
      </div>

      <Suspense key={JSON.stringify([source, category, query, requestedPage])} fallback={<LoadingState compact />}>
        <LatestResults news={news} filters={{ source, category, query }} requestedPage={requestedPage} />
      </Suspense>
    </PageShell>
  );
}

async function NewsUpdated({ news }: { news: Promise<FetchResult<NewsItem>> }) {
  const { updatedAt, stale, items } = await news;
  return items.length ? <UpdatedBadge updatedAt={updatedAt} stale={stale} /> : null;
}

async function LatestResults({
  news, filters, requestedPage
}: {
  news: Promise<FetchResult<NewsItem>>;
  filters: Filters;
  requestedPage: number;
}) {
  const { locale, copy } = getLocalization();
  const { items, errors } = await news;
  const filtered = await filterLocalizedNews(items, filters, locale);
  const { source, category, query } = filters;
  const href = (page: number) => searchHref("/latest", { source, category, q: query, page: page > 1 ? String(page) : undefined });
  const reset = (source || category || query) && <Link href="/latest" className="secondary-link">{copy.latest.clearFilters}</Link>;

  if (items.length === 0 && errors.length > 0) {
    return (
      <EmptyState
        title={copy.home.feedsUnavailable}
        message={copy.home.checkBack}
        action={<a href={href(1)} className="secondary-link">{copy.common.tryAgain}</a>}
      />
    );
  }

  if (filtered.length === 0) {
    return (
      <>
        <SourceErrorNotice errors={errors} />
        <EmptyState
          title={copy.latest.noMatches}
          message={query ? copy.latest.queryHint(query) : copy.latest.filterHint}
          action={reset}
        />
      </>
    );
  }

  const pages = Math.ceil(filtered.length / PAGE_SIZE);
  const page = Math.min(requestedPage, pages);
  const start = (page - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  return (
    <div id="news-results">
      <SourceErrorNotice errors={errors} />
      <div className="news-results-meta">
        <p>{copy.latest.results(start + 1, start + visible.length, filtered.length)}</p>
        {reset}
      </div>
      <div>
        {visible.map((item) => <NewsCard key={item.id} item={item} />)}
      </div>
      {pages > 1 && (
        <nav aria-label={copy.latest.pagination} className="news-pagination">
          {page > 1 && <Link href={href(page - 1) + "#news-results"} rel="prev" prefetch={false} className="secondary-link">&larr; {copy.latest.previous}</Link>}
          <p className="pagination-page" aria-current="page">{page} / {pages}</p>
          {page < pages && <Link href={href(page + 1) + "#news-results"} rel="next" prefetch={false} className="secondary-link">{copy.latest.next} &rarr;</Link>}
        </nav>
      )}
    </div>
  );
}
