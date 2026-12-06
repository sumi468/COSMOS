import assert from "node:assert/strict";
import { test } from "node:test";
import { summaryModule } from "./summaryModule.mjs";

const providers = {
  NASA: "National Aeronautics and Space Administration",
  JAXA: "Japan Aerospace Exploration Agency"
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
      id: "epsilon",
      name: "Epsilon S | Demo Flight",
      net: "2027-02-01T03:30:00Z",
      net_precision: { abbrev: "MIN" },
      status: { name: "Go for Launch" },
      launch_service_provider: { name: providers.JAXA }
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
const { getUpcomingEvents } = await import(await summaryModule("lib/launches.ts", (source) =>
  resolveLib(source) + `
const testRecords = ${JSON.stringify(records)};
const fetch = async (url) => Response.json({ results: testRecords[new URL(url).searchParams.get("search")] });
`
));
const { launchDateLabel, hasLaunchCountdown } = await import(await summaryModule("lib/format.ts", resolveLib));

test("retains launches with the feed's full agency names and skips invalid or unrelated records", async () => {
  const result = await getUpcomingEvents();
  assert.deepEqual(result.items.map(({ agency, datePrecision }) => [agency, datePrecision]), [["JAXA", "MIN"], ["NASA", "M"]]);
  assert.deepEqual(result.errors, []);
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
