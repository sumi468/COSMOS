import { test } from "node:test";
import assert from "node:assert/strict";
import { summaryModule } from "./summaryModule.mjs";

const japaneseTextUrl = await summaryModule("lib/japaneseText.ts", (source) => source.replace(
  'import { translateJapanese } from "@/lib/translateJapanese";',
  `const translateJapanese = async (text) => {
    if (text === "Temporarily unavailable") throw new Error("worker interrupted");
    if (text === "NGC 7293") return text;
    if (text === "The Helix Nebula") return "らせん星雲";
    if (text === "The image shows a cloud of gas.") return "この画像にはガスの雲が写っています。";
    return "国際宇宙ステーションの観測";
  };`
));
const { getJapaneseText } = await import(japaneseTextUrl);

const japaneseNewsUrl = await summaryModule("lib/japaneseNews.ts", (source) => source
  .replace('import { cache } from "react";', 'const cache = (fn) => fn;')
  .replace('import { fetchJapaneseJaxaFeed } from "@/lib/jaxa";', `const fetchJapaneseJaxaFeed = async () => [{
    title: "月探査機の運用を開始",
    description: "月探査機による観測を開始しました。",
    link: "https://www.jaxa.jp/press/2026/11/20261127-1_j.html"
  }];`)
  .replace('import { filterNews, type NewsFilters } from "@/lib/news";', `const filterNews = (items, filters) => items.filter(item =>
    (!filters.source || item.source === filters.source) && (!filters.query || item.title.includes(filters.query))
  );`)
  .replace('"@/lib/japaneseText"', JSON.stringify(japaneseTextUrl))
);
const { getJapaneseNewsText, filterLocalizedNews } = await import(japaneseNewsUrl);

const jaxa = {
  id: "jaxa",
  source: "JAXA",
  title: "Lunar spacecraft operations begin",
  summary: "",
  officialUrl: "https://global.jaxa.jp/press/2026/11/20261127-1_e.html"
};
const nasa = {
  id: "nasa",
  source: "NASA",
  title: "New observations at the International Space Station",
  summary: "NASA is preparing to install instruments aboard the Kibo (きぼう) module.",
  officialUrl: "https://www.nasa.gov/news-release/example/"
};

test("uses the matching official Japanese JAXA release, even with an empty English excerpt", async () => {
  assert.deepEqual(await getJapaneseNewsText(jaxa, "title"), {
    text: "月探査機の運用を開始", language: "ja", translated: false
  });
  assert.deepEqual(await getJapaneseNewsText(jaxa, "summary"), {
    text: "月探査機による観測を開始しました。", language: "ja", translated: false
  });
});

test("translates English news with an incidental Japanese term and preserves Japanese originals", async () => {
  assert.deepEqual(await getJapaneseNewsText(nasa, "summary"), {
    text: "国際宇宙ステーションの観測", language: "ja", translated: true
  });
  assert.deepEqual(await getJapaneseNewsText({ ...nasa, summary: "月の観測を始めました。" }, "summary"), {
    text: "月の観測を始めました。", language: "ja", translated: false
  });
});

test("keeps the source text readable when translation fails", async () => {
  assert.deepEqual(await getJapaneseNewsText({ ...nasa, summary: "Temporarily unavailable" }, "summary"), {
    text: "Temporarily unavailable", language: "en", translated: false
  });
});

test("Japanese headline search preserves agency filters and English searches", async () => {
  const items = [jaxa, nasa];
  assert.deepEqual(await filterLocalizedNews(items, { query: "月探査機" }, "ja"), [jaxa]);
  assert.deepEqual(await filterLocalizedNews(items, { query: "国際宇宙", source: "JAXA" }, "ja"), []);
  assert.deepEqual(await filterLocalizedNews(items, { query: "International Space Station" }, "ja"), [nasa]);
  assert.deepEqual(await filterLocalizedNews(items, { query: "月探査機" }, "en"), []);
});


test("localizes photo captions and preserves catalog identifiers and empty descriptions", async () => {
  assert.deepEqual(await getJapaneseText("The Helix Nebula"), {
    text: "らせん星雲", language: "ja", translated: true
  });
  assert.deepEqual(await getJapaneseText("The image shows a cloud of gas."), {
    text: "この画像にはガスの雲が写っています。", language: "ja", translated: true
  });
  assert.deepEqual(await getJapaneseText("NGC 7293"), {
    text: "NGC 7293", language: "en", translated: false
  });
  assert.equal(await getJapaneseText(" "), null);
});
