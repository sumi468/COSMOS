import { decodeId, encodeId } from "@/lib/id";
import { getLastGood, setLastGood } from "@/lib/cache";
import { fetchCache } from "@/lib/fetchPolicy";
import type { Agency, EventKind, FetchResult, LaunchWebcast, SourceFetchError, UpcomingEvent } from "@/types/cosmos";

// Launch Library 2 (https://ll.thespacedevs.com) is a free, key-free,
// community-maintained public database of rocket launches and space
// events, used by most launch-tracking apps. We use the production
// endpoint (ll.thespacedevs.com), which is rate-limited but doesn't
// require registration; set LAUNCH_LIBRARY_API_KEY server-side to raise
// the limit if you register with The Space Devs.
const BASE_URL = "https://ll.thespacedevs.com/2.2.0";
const CACHE_KEY = "upcoming-events";
const REVALIDATE_SECONDS = 1800; // launch schedules move slowly; be polite to a free API
const AGENCY_SCHEDULES: Record<Agency, string> = {
  NASA: "https://www.nasa.gov/events/",
  JAXA: "https://www.jaxa.jp/countdown/index_j.html"
};

function mapAgency(name?: string | null): Agency | undefined {
  const provider = name?.trim().toLowerCase();
  if (provider === "nasa" || provider === "national aeronautics and space administration") return "NASA";
  if (provider === "jaxa" || provider === "japan aerospace exploration agency") return "JAXA";
}

function kindFromName(name: string, missionType?: string): EventKind {
  const text = `${name} ${missionType ?? ""}`.toLowerCase();
  if (text.includes("spacewalk") || text.includes("eva")) return "Spacewalk";
  if (text.includes("dock")) return "Docking";
  if (text.includes("flyby")) return "Flyby";
  if (text.includes("land")) return "Landing";
  return "Launch";
}

type LaunchVideo = {
  url?: unknown;
  priority?: number;
  type?: { name?: string };
  language?: { code?: string };
  end_time?: string;
};

type LaunchRecord = {
  id?: string | null;
  slug?: string | null;
  name?: string | null;
  launch_service_provider?: { name?: string | null };
  net?: string | null;
  window_start?: string | null;
  window_end?: string | null;
  net_precision?: { abbrev?: string | null };
  status?: { name?: string | null };
  mission?: { description?: string | null; type?: string };
  rocket?: { configuration?: { full_name?: string } };
  pad?: { name?: string; location?: { name?: string } };
  image?: string | null;
  vidURLs?: LaunchVideo[] | null;
};

function officialWebcasts(videos: LaunchVideo[] | null | undefined): LaunchWebcast[] {
  if (!Array.isArray(videos)) return [];

  return videos.flatMap((video) => {
    if (video?.type?.name !== "Official Webcast" || typeof video.url !== "string") return [];
    const url = URL.canParse(video.url) ? new URL(video.url) : undefined;
    if (url?.protocol !== "https:" || url.username || url.password) return [];

    const language = video.language?.code;
    const endTime = Date.parse(video.end_time ?? "");
    return [{
      url: url.href,
      language: language === "jp" ? "ja" : language,
      endTime: Number.isFinite(endTime) ? endTime : undefined,
      priority: video.priority ?? Number.MAX_SAFE_INTEGER
    }];
  }).sort((a, b) => a.priority - b.priority)
    .map(({ url, language, endTime }) => ({ url, language, endTime }));
}

async function fetchLaunchData(path: string) {
  const key = process.env.LAUNCH_LIBRARY_API_KEY;
  const headers: Record<string, string> = {};
  if (key) headers.Authorization = `Token ${key}`;
  const res = await fetch(BASE_URL + path, { headers, ...fetchCache(REVALIDATE_SECONDS), signal: AbortSignal.timeout(8_000) });
  if (!res.ok) throw new Error(`Launch Library responded ${res.status}`);
  return res.json();
}

async function fetchLaunches(agencySearch: Agency): Promise<LaunchRecord[]> {
  const data = await fetchLaunchData(`/launch/upcoming/?search=${agencySearch}&limit=15&mode=detailed`);
  return data?.results ?? [];
}

function toEvent(launch: LaunchRecord | null): UpcomingEvent | null {
  const id = launch?.id ?? launch?.slug;
  const agency = mapAgency(launch?.launch_service_provider?.name);
  const timestamp = Date.parse(launch?.net ?? launch?.window_start ?? "");
  if (!launch || !id || !agency || !Number.isFinite(timestamp)) return null;

  return {
    id: encodeId(id),
    title: launch.name ?? "Untitled launch",
    agency,
    kind: kindFromName(launch.name ?? "", launch.mission?.type),
    netDate: new Date(timestamp).toISOString(),
    datePrecision: launch.net_precision?.abbrev ?? undefined,
    windowEnd: launch.window_end ?? undefined,
    status: launch.status?.name ?? "TBD",
    description:
      launch.mission?.description ??
      `${launch.rocket?.configuration?.full_name ?? "Rocket"} launch from ${launch.pad?.name ?? "an undisclosed pad"}.`,
    officialUrl: AGENCY_SCHEDULES[agency],
    imageUrl: launch.image ?? undefined,
    location: [launch.pad?.name, launch.pad?.location?.name].filter(Boolean).join(", "),
    webcasts: officialWebcasts(launch.vidURLs)
  };
}

export async function getUpcomingEvents(): Promise<FetchResult<UpcomingEvent>> {
  const errors: SourceFetchError[] = [];
  const collected: UpcomingEvent[] = [];
  const seenIds = new Set<string>();

  await Promise.all(
    (["NASA", "JAXA"] as const).map(async (agencyQuery) => {
      try {
        const launches = await fetchLaunches(agencyQuery);
        for (const launch of launches) {
          const event = toEvent(launch);
          if (!event || seenIds.has(event.id)) continue;

          seenIds.add(event.id);
          collected.push(event);
        }
      } catch {
        errors.push({ agency: agencyQuery });
      }
    })
  );

  collected.sort((a, b) => new Date(a.netDate).getTime() - new Date(b.netDate).getTime());

  if (collected.length > 0) {
    setLastGood(CACHE_KEY, collected);
    return { items: collected, updatedAt: new Date().toISOString(), stale: false, errors };
  }
  const fallback = getLastGood<UpcomingEvent[]>(CACHE_KEY);
  if (fallback) {
    return { items: fallback.value, updatedAt: fallback.updatedAt, stale: true, errors };
  }
  return { items: [], updatedAt: new Date().toISOString(), stale: false, errors };
}

export async function getUpcomingEventById(id: string): Promise<UpcomingEvent | null> {
  if (!/^[\w-]+$/.test(id)) return null;

  const { items } = await getUpcomingEvents();
  const listed = items.find((event) => event.id === id);
  if (listed) return listed;

  // A calendar link can be opened after the launch leaves the upcoming feed.
  if (id.length !== 48) return null;
  const launchId = decodeId(id);
  if (!/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(launchId)) return null;

  try {
    const event = toEvent(await fetchLaunchData(`/launch/${launchId}/`));
    return event?.id === id ? event : null;
  } catch {
    return null;
  }
}
