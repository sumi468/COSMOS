import type { ReactNode } from "react";
import { getLocalization } from "@/lib/localization";
import type { SourceFetchError } from "@/types/cosmos";

export function EmptyState({ title, message, action }: { title: string; message?: string; action?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-cosmos-line bg-cosmos-surface px-5 py-9 text-center sm:px-8 sm:py-12">
      <p className="font-display text-base text-cosmos-ink">{title}</p>
      {message && <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-cosmos-muted">{message}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function SourceErrorNotice({ errors }: { errors: SourceFetchError[] }) {
  if (errors.length === 0) return null;
  const { locale, copy } = getLocalization();
  const agencies = [...new Set(errors.map((error) => error.agency))];
  const names = new Intl.ListFormat(locale).format(agencies);

  return <p className="source-notice">{copy.sourceErrors.feedsPartial(names)}</p>;
}
