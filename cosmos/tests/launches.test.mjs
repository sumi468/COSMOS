import assert from "node:assert/strict";
import { test } from "node:test";
import { summaryModule } from "./summaryModule.mjs";

const providers = {
  NASA: "National Aeronautics and Space Administration",
  JAXA: "Japan Aerospace Exploration Agency"
};
const completedLaunch = {
  id: "0e16926f-0adb-421d-96cc-ed32563a2c6f",
  name: "SLS Block 1 | Artemis II",
  net: "2026-04-01T22:35:12Z",
  net_precision: { abbrev: "MIN" },
  status: { name: "Launch Successful" },
  launch_service_provider: { name: providers.NASA }
};
const records = {
  NASA: [
    {
      id: "artemis",
      name: "SLS Block 1 | Artemis III",
      net: "2027-06-30T00:00:00Z",
      net_precision: { abbrev: "M" },
      status: { name: "To Be Determined" },
      launch_service_provider: { name: providers.NASA }
    },
    { id: "unrelated", net: "2027-03-01T00:00:00Z", launch_service_provider: { name: "Other agency" } },
    { id: "invalid", net: "unknown", launch_service_provider: { name: providers.NASA } }
  ],
  JAXA: [
    {
      id: "cb0c27fd-496c-4f74-aa04-9c0e5af33e3c",
      name: "Epsilon S | Demo Flight",
      net: "2027-02-01T03:30:00Z",
      window_end: "2027-02-01T08:00:00Z",
      net_precision: { abbrev: "MIN" },
      status: { name: "Go for Launch" },
      launch_service_provider: { name: providers.JAXA },
      vidURLs: [
        { url: "https://youtu.be/examplestream", type: { name: "Official Webcast" }, language: { code: "jp" }, priority: 12 },
        { url: "https://www.nasa.gov/live/", type: { name: "Official Webcast" }, language: { code: "en" }, priority: 10, end_time: "2027-02-01T07:00:00Z" },
        { url: "https://example.com/creator", type: { name: "Unofficial Webcast" } },
        { url: "javascript:alert(1)", type: { name: "Official Webcast" } },
        { url: "https://some-user:pass@example.com/", type: { name: "Official Webcast" } },
        null
      ]
    }
  ]
};

const lib = await Promise.all(["id", "cache", "fetchPolicy", "messages"].map(async (name) => [
  `"@/lib/${name}"`,
  JSON.stringify(await summaryModule(`lib/${name}.ts`))
]));
const resolveLib = (source) => {
  for (const [specifier, url] of lib) source = source.replaceAll(specifier, url);
  return source;
};
const { getUpcomingEvents, getUpcomingEventById } = await import(await summaryModule("lib/launches.ts", (source) =>
  resolveLib(source) + `
const testRecords = ${JSON.stringify(records)};
const fetch = async (url) => {
  const archived = ${JSON.stringify(completedLaunch)};
  const { pathname, searchParams: params } = new URL(url);
  if (pathname === "/2.2.0/launch/" + archived.id + "/") return Response.json(archived);
  if (pathname !== "/2.2.0/launch/upcoming/") return new Response(null, { status: 404 });
  if (params.get("mode") !== "detailed") return new Response(null, { status: 400 });
  return Response.json({ results: testRecords[params.get("search")] });
};
`
));
const formatUrl = await summaryModule("lib/format.ts", resolveLib);
const { launchDateLabel, hasLaunchCountdown } = await import(formatUrl);
const { googleLaunchCalendarUrl, launchCalendarFile, launchCalendarTimes, outlookLaunchCalendarUrl } = await import(
  await summaryModule("lib/launchCalendar.ts", (source) => source.replaceAll('"@/lib/format"', JSON.stringify(formatUrl)))
);

test("retains launches with the feed's full agency names and skips invalid or unrelated records", async () => {
  const result = await getUpcomingEvents();
  assert.deepEqual(result.items.map(({ agency, datePrecision }) => [agency, datePrecision]), [["JAXA", "MIN"], ["NASA", "M"]]);
  assert.deepEqual(result.errors, []);
});

test("saved launch links resolve after the launch leaves the upcoming feed", async () => {
  const archivedId = Buffer.from(completedLaunch.id).toString("base64url");
  const { items } = await getUpcomingEvents();
  assert.ok(items.every((item) => item.id !== archivedId));
  const archived = await getUpcomingEventById(archivedId);
  assert.equal(archived?.title, completedLaunch.name);
  assert.equal(archived.status, "Launch Successful");
  assert.equal(archived.officialUrl, "https://www.nasa.gov/events/");
  assert.equal(items[0].officialUrl, "https://www.jaxa.jp/countdown/index_j.html");
  assert.equal(await getUpcomingEventById("unknown"), null);
});

test("uses the source's date precision and shows a countdown for a confirmed launch time", async () => {
  const { items: [epsilon, artemis] } = await getUpcomingEvents();

  assert.match(launchDateLabel(epsilon, "ja"), /12:30/);
  assert.match(launchDateLabel(epsilon, "en"), /UTC/);
  assert.equal(hasLaunchCountdown(epsilon), true);
  assert.equal(launchDateLabel(artemis, "ja"), "2027年6月");
  assert.equal(launchDateLabel(artemis, "en"), "June 2027");
  assert.equal(hasLaunchCountdown(artemis), false);
  assert.equal(hasLaunchCountdown({ ...epsilon, status: "To Be Determined" }), false);
  assert.equal(launchDateLabel({ ...artemis, datePrecision: "H1" }, "ja"), "2027年上半期");
  assert.equal(launchDateLabel({ ...artemis, datePrecision: undefined }, "ja"), "日時未定");
});

test("retains only safe official webcast URLs with correct priority, language, and end time", async () => {
  const { items: [epsilon, artemis] } = await getUpcomingEvents();
  assert.deepEqual(epsilon.webcasts, [
    { url: "https://www.nasa.gov/live/", language: "en", endTime: Date.parse("2027-02-01T07:00:00Z") },
    { url: "https://youtu.be/examplestream", language: "ja", endTime: undefined }
  ]);
  assert.deepEqual(artemis.webcasts, []);
});

test("exports only future confirmed launches and uses the actual launch window", async () => {
  const { items: [epsilon, artemis] } = await getUpcomingEvents();
  const now = Date.parse("2026-12-09T00:00:00Z");

  assert.deepEqual(launchCalendarTimes(epsilon, now), {
    start: Date.parse("2027-02-01T03:30:00Z"), end: Date.parse("2027-02-01T08:00:00Z")
  });
  assert.deepEqual(launchCalendarTimes({ ...epsilon, windowEnd: undefined }, now), {
    start: Date.parse("2027-02-01T03:30:00Z"), end: Date.parse("2027-02-01T04:00:00Z")
  });
  assert.equal(launchCalendarTimes(artemis, now), null);
  assert.equal(launchCalendarTimes({ ...epsilon, status: "Hold" }, now), null);
  assert.equal(launchCalendarTimes({ ...epsilon, netDate: "unknown" }, now), null);
  assert.equal(launchCalendarTimes(epsilon, Date.parse(epsilon.netDate)), null);
});

test("opens an Outlook event draft with the published UTC window and escaped launch details", async () => {
  const { items: [epsilon] } = await getUpcomingEvents();
  const event = { ...epsilon, title: "試験 & 実証", description: "T-0 < estimated & subject to change\nCheck the source.", location: "内之浦" };
  const times = launchCalendarTimes(event, Date.parse("2026-12-09T00:00:00Z"));
  const url = new URL(outlookLaunchCalendarUrl(event, times));
  const detail = "https://cosmos-rose-ten.vercel.app/upcoming/" + event.id;

  assert.equal(url.origin, "https://outlook.live.com");
  assert.equal(url.pathname, "/calendar/deeplink/compose");
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    path: "/calendar/action/compose",
    rru: "addevent",
    startdt: "2027-02-01T03:30:00Z",
    enddt: "2027-02-01T08:00:00Z",
    subject: "試験 & 実証",
    body: "T-0 &lt; estimated &amp; subject to change<br>Check the source.<br><br>" + detail,
    location: "内之浦"
  });
});

test("calendar exports include the COSMOS details URL and preserve UTF-8 text and UTC dates", async () => {
  const { items: [epsilon] } = await getUpcomingEvents();
  const now = Date.parse("2026-12-09T00:00:00Z");
  const event = {
    ...epsilon,
    title: "打ち上げ🚀".repeat(15),
    description: "T-0, launch; watch\\listen\r\nSecond line",
    location: "内之浦, 日本"
  };
  const times = launchCalendarTimes(event, now);
  const file = launchCalendarFile(event, times, now);
  const unfolded = file.replaceAll("\r\n ", "");
  const detail = "https://cosmos-rose-ten.vercel.app/upcoming/" + event.id;

  assert.ok(file.endsWith("END:VCALENDAR\r\n"));
  assert.ok(file.split("\r\n").every((line) => Buffer.byteLength(line) <= 75));
  assert.ok(unfolded.includes(`SUMMARY:${event.title}\r\n`));
  assert.ok(unfolded.includes("DESCRIPTION:T-0\\, launch\\; watch\\\\listen\\nSecond line\\n\\n" + detail + "\r\n"));
  assert.ok(unfolded.includes("URL:" + detail + "\r\n"));
  assert.ok(unfolded.includes("UID:" + event.id + "@cosmos-rose-ten.vercel.app\r\n"));
  assert.ok(unfolded.includes("LOCATION:内之浦\\, 日本\r\n"));
  assert.ok(unfolded.includes("DTSTAMP:20261209T000000Z\r\nDTSTART:20270201T033000Z\r\nDTEND:20270201T080000Z"));
  const google = new URL(googleLaunchCalendarUrl(event, times));
  assert.equal(google.origin, "https://calendar.google.com");
  assert.equal(google.searchParams.get("dates"), "20270201T033000Z/20270201T080000Z");
  assert.equal(google.searchParams.get("text"), event.title);
  assert.equal(google.searchParams.get("location"), event.location);
  assert.equal(google.searchParams.get("details"), event.description + "\n\n" + detail);
});
