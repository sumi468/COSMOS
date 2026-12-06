import Link from "next/link";
import type { ReactNode } from "react";
import { ALL_CATEGORIES } from "@/lib/news";
import { searchHref } from "@/lib/searchParams";
import { getLocalization } from "@/lib/localization";
import type { Agency, NewsCategory } from "@/types/cosmos";

function Chip({ href, active, children }: { href: string; active: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      prefetch={false}
      aria-current={active ? "true" : undefined}
      className="filter-chip"
    >
      {children}
    </Link>
  );
}

export default function FilterBar({
  source,
  category,
  query
}: {
  source?: Agency;
  category?: NewsCategory;
  query?: string;
}) {
  const { copy } = getLocalization();

  return (
    <div className="news-filters">
      <nav aria-label={copy.latest.sourceFilter} className="filter-options">
        <Chip href={searchHref("/latest", { category, q: query })} active={!source}>{copy.common.all}</Chip>
        {(["NASA", "JAXA"] as const).map((agency) => (
          <Chip key={agency} href={searchHref("/latest", { source: agency, category, q: query })} active={source === agency}>
            {agency}
          </Chip>
        ))}
      </nav>
      <details key={category} className="category-filter">
        <summary><span>{category ? copy.category[category] : copy.common.allCategories}</span></summary>
        <nav aria-label={copy.latest.categoryFilter} className="filter-options category-options">
          <Chip href={searchHref("/latest", { source, q: query })} active={!category}>{copy.common.allCategories}</Chip>
          {ALL_CATEGORIES.map((option) => (
            <Chip key={option} href={searchHref("/latest", { source, category: option, q: query })} active={category === option}>
              {copy.category[option]}
            </Chip>
          ))}
        </nav>
      </details>
    </div>
  );
}
