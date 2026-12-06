import SearchIcon from "@/components/SearchIcon";
import { getLocalization } from "@/lib/localization";

export default function SearchBar({
  action,
  defaultValue,
  placeholder,
  fields
}: {
  action: string;
  defaultValue?: string;
  placeholder?: string;
  fields?: Record<string, string | undefined>;
}) {
  const { copy } = getLocalization();

  return (
    <form action={action} method="get" role="search" className="relative">
      {Object.entries(fields ?? {}).map(([name, value]) => value && (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <input
        key={defaultValue ?? ""}
        type="search"
        name="q"
        defaultValue={defaultValue}
        aria-label={copy.common.search}
        placeholder={placeholder ?? copy.common.searchPlaceholder}
        className="min-h-12 w-full rounded-xl border border-cosmos-line bg-cosmos-surface px-4 pr-14 text-base text-cosmos-ink outline-none placeholder:text-cosmos-muted focus:border-cosmos-accent/40 sm:text-sm"
      />
      <button
        type="submit"
        aria-label={copy.common.search}
        className="absolute inset-y-1 right-1 grid w-11 place-items-center rounded-lg text-cosmos-accent hover:bg-cosmos-accent/10"
      >
        <SearchIcon />
      </button>
    </form>
  );
}
