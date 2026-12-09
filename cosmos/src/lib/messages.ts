import type { Locale } from "@/lib/language";

const en = {
  nav: {
    home: "Home",
    latest: "Latest",
    latestShort: "Latest",
    missions: "Missions",
    upcoming: "Upcoming",
    images: "Images",
    settings: "Settings",
    label: "Main navigation",
    search: "Search",
    sources: "NASA & JAXA official feeds.",
    independent: "Not affiliated with either agency."
  },
  meta: {
    title: "COSMOS — Explore What’s Happening Beyond Earth.",
    description: "Track NASA and JAXA news, missions, launches, and space imagery in one place — sourced directly from official feeds."
  },
  common: {
    all: "ALL",
    skipToContent: "Skip to content",
    allCategories: "All categories",
    search: "Search",
    searchPlaceholder: "Search ISS, Artemis, H3, James Webb…",
    tryAgain: "Try again",
    officialSource: "Official source",
    organization: "Organization",
    status: "Status",
    target: "Target",
    machineTranslation: "Machine translation",
    loading: "Loading…"
  },
  hero: {
    journal: "Independent space journal",
    title: "Go beyond.",
    titleSecond: "Stay curious.",
    description: "Follow missions, launches, and discoveries from NASA and JAXA.",
    start: "Start exploring",
    latest: "Featured stories",
    photoAlt: "Sunlight illuminates Saturn and its rings in a photo from Cassini.",
    photoCaption: "Saturn photographed by Cassini",
    destinations: {
      missions: "Explore missions",
      upcoming: "Launch schedule",
      images: "Space gallery"
    }
  },
  home: {
    dispatches: "Dispatches from NASA & JAXA",
    stories: "Stories from beyond Earth",
    feedsUnavailable: "Couldn’t load NASA and JAXA news",
    checkBack: "Official feeds are temporarily unreachable. Please check back shortly.",
    fromAgencies: "From NASA & JAXA",
    viewAll: "View all",
    noMoreStories: "No additional stories right now",
    whatsNext: "What's next",
    fullSchedule: "Full schedule",
    eventsUnavailable: "Couldn’t load upcoming events",
    noLaunchesInWindow: "No confirmed NASA or JAXA launches found in the current window.",
    inFocus: "In focus",
    allMissions: "All missions"
  },
  latest: {
    title: "All NASA & JAXA news",
    searchPlaceholder: "Search news",
    sourceFilter: "Filter by source",
    categoryFilter: "Filter by category",
    clearFilters: "Clear filters",
    pagination: "News pages",
    previous: "Previous",
    next: "Next",
    results: (start: number, end: number, total: number) => `${start}–${end} of ${total} stories`,
    noMatches: "No matching stories",
    filterHint: "Try a different filter combination.",
    queryHint: (query: string) => 'Nothing found for "' + query + '". Try a different term or clear the filters.'
  },
  news: {
    back: "Back to Latest",
    loadFailed: "Couldn’t load the article",
    retryHint: "This article couldn’t be loaded right now. Please try again, or head back to Latest.",
    excerpt: "Source excerpt",
    excerptUnavailable: "The source excerpt is unavailable. Please read the official article below.",
    noExcerpt: "No summary available. See the official source for details.",
    japaneseOnly: "This is a Japanese-language press release with no separate English-language article. See the official source for details.",
    publishedVia: (feed: string, source: string) =>
      "Published via " + feed + ". COSMOS shows a short excerpt. Read the full article on " + source + "’s own site.",
    readArticle: "Read official article",
    showOriginal: "Show original headline and excerpt",
    readJapanese: "Read the full article in Japanese",
    readGoogleTranslation: "Read in Japanese via Google Translate"
  },
  missions: {
    title: "Space missions",
    description: "Explore the spacecraft, observatories, and programs of NASA and JAXA.",
    spotlight: "Featured mission",
    nasaAndPartners: "NASA & international partners",
    jaxa: "JAXA missions",
    profile: "Mission profile",
    officialLogo: (agency: string) => `${agency} official logo`,
    back: "Back to Missions",
    officialSite: "Official website",
    relatedNews: "Related news"
  },
  upcoming: {
    title: "Upcoming launches",
    next: "Next on the schedule",
    schedule: "Launch timeline",
    viewEvent: "View event",
    noLaunches: "No upcoming NASA or JAXA launches listed",
    checkSchedules: "Check back for updates or see NASA’s official events calendar.",
    nasaSchedule: "NASA events calendar",
    attribution: "Launch data provided by The Space Devs via Launch Library 2 (thespacedevs.com).",
    localDates: "Times are shown in UTC when available."
  },
  event: {
    back: "Back to Upcoming",
    label: "Event",
    vehicleImage: "Vehicle image",
    archivePhoto: "Archive photo · Artemis I",
    countdown: "Countdown",
    localDate: "Scheduled date",
    dateUnconfirmed: "Date to be announced",
    yearHalf: (year: number, half: 1 | 2) => `${half === 1 ? "First" : "Second"} half of ${year}`,
    kind: "Type",
    location: "Location",
    description: "Description",
    source: "Source",
    agencySchedule: (agency: string) => `${agency} schedule`,
    watchWebcast: "Watch official webcast",
    nasaLive: "NASA Live",
    jaxaChannel: "JAXA official channel",
    addToCalendar: "Add to calendar",
    googleCalendar: "Google Calendar",
    appleCalendar: "Apple Calendar",
    calendarWebAction: "Open in browser",
    calendarFileAction: "Download .ics file",
    outlookCalendarFile: "Download .ics for Outlook",
    calendarNote: "Your calendar saves the time shown now. Check COSMOS for schedule changes.",
    inProgress: "In progress / TBD",
    units: { days: "D", hours: "H", minutes: "M", seconds: "S" }
  },
  images: {
    title: "Space Images",
    searchPlaceholder: "Search NASA images",
    topicsLabel: "Image topics",
    topics: { nebula: "Nebulae", galaxy: "Galaxies", moon: "The Moon", mars: "Mars" },
    clearSearch: "Back to the gallery",
    pictureOfDay: "Latest Astronomy Picture",
    apodUnavailable: "Couldn’t load NASA’s latest astronomy picture.",
    savedImage: "Showing the last saved image.",
    gallery: "Gallery",
    library: "NASA Image and Video Library",
    libraryUnavailable: "Couldn’t load the NASA image library.",
    noImages: "No images found",
    searchHint: "Try a different search term.",
    videoNotice: "Today’s NASA feature is a video. View it at the official source below.",
    credit: "Credit",
    photoAlt: "NASA space image",
    translating: "Translating photo details…",
    readSource: "Read official source"
  },
  search: {
    title: "Find news & missions",
    hint: "Results include both news and mission pages, with source and date shown.",
    news: "News",
    noResults: (query: string) => 'No results for "' + query + '"'
  },
  settings: {
    language: "Display language",
    theme: "Display theme",
    themes: { dark: "Dark", light: "Light" },
    about: "About COSMOS",
    description: "COSMOS aggregates real-time public information directly from NASA and JAXA’s official feeds and APIs. News headlines and excerpts are translated for Japanese display. Each article includes a link to the original source. On article pages, you can generate an AI brief in your display language from the available source text. AI briefs are labeled and may contain mistakes.",
    sources: "Data sources",
    visit: "Visit",
    independence: "COSMOS is an independent, unofficial app. It is not produced, endorsed, or affiliated with NASA or JAXA. NASA content is generally not copyrighted in the United States. JAXA press materials remain subject to JAXA’s own usage policies. Always confirm mission-critical or time-critical details on the agencies’ own sites."
  },
  sources: {
    nasaReleases: "NASA News Releases (RSS)",
    nasaLatest: "NASA Recently Published (RSS)",
    nasaArtemis: "NASA Artemis (RSS)",
    nasaStation: "NASA Space Station (RSS)",
    jaxaReleases: "JAXA Press Release, English (RSS)",
    apod: "NASA Astronomy Picture of the Day (RSS)",
    nasaImages: "NASA Image and Video Library (API)",
    launchLibrary: "Launch Library 2 by The Space Devs (API)"
  },
  sourceErrors: {
    feedsPartial: (agencies: string) => `Some ${agencies} updates are delayed.`,
    news: (agency: string, feed: string) => "Couldn’t load " + agency + " news (" + feed + ")",
    events: (agency: string) => "Couldn’t load upcoming " + agency + " events"
  },
  time: {
    savedData: "Showing last saved data",
    justNow: "Just now",
    yesterday: "Yesterday",
    minutesAgo: (count: number) => count + "m ago",
    hoursAgo: (count: number) => count + "h ago",
    daysAgo: (count: number) => count + "d ago",
    updatedNow: "Updated just now",
    updatedMinutes: (count: number) => "Updated " + count + " min ago",
    updatedHours: (count: number) => "Updated " + count + "h ago",
    updatedToday: "Updated today"
  },
  category: {
    Launch: "Launch",
    Mission: "Mission",
    Science: "Science",
    ISS: "ISS",
    "Space Telescope": "Space Telescope",
    Earth: "Earth",
    Moon: "Moon",
    Mars: "Mars",
    Astronomy: "Astronomy",
    Aeronautics: "Aeronautics",
    General: "General"
  },
  missionStatus: {
    Upcoming: "Upcoming",
    Active: "Active",
    Extended: "Extended",
    Completed: "Completed"
  },
  agency: {
    NASA: "NASA",
    JAXA: "JAXA",
    International: "International",
    Commercial: "Commercial"
  },
  eventKind: {
    Launch: "Launch",
    Spacewalk: "Spacewalk",
    Docking: "Docking",
    Flyby: "Flyby",
    Landing: "Landing",
    Milestone: "Milestone"
  },
  notFound: {
    title: "Page not found",
    home: "Back to Home"
  }
};

const ja: typeof en = {
  nav: {
    home: "ホーム",
    latest: "最新ニュース",
    latestShort: "ニュース",
    missions: "ミッション",
    upcoming: "予定",
    images: "画像",
    settings: "設定",
    label: "メインメニュー",
    search: "検索",
    sources: "情報源はNASAとJAXAの公式フィードです。",
    independent: "COSMOSは独立したアプリです。"
  },
  meta: {
    title: "COSMOS — 地球の先で起きていること",
    description: "NASAとJAXAの公式情報をもとに、宇宙のニュース、ミッション、打ち上げ予定、画像をまとめてチェックできます。"
  },
  common: {
    all: "すべて",
    skipToContent: "本文へ移動",
    allCategories: "すべてのカテゴリ",
    search: "検索",
    searchPlaceholder: "ISS、アルテミス、H3、ジェイムズ・ウェッブなどを検索",
    tryAgain: "再試行",
    officialSource: "公式情報源",
    organization: "機関",
    status: "ステータス",
    target: "目的地",
    machineTranslation: "機械翻訳",
    loading: "読み込み中…"
  },
  hero: {
    journal: "独立系の宇宙ジャーナル",
    title: "地球の先へ。",
    titleSecond: "好奇心のままに。",
    description: "NASAとJAXAのミッション、打ち上げ予定、宇宙の発見を追いかけよう。",
    start: "探索を始める",
    latest: "特集を見る",
    photoAlt: "太陽の光を浴びる土星と環。探査機カッシーニが撮影。",
    photoCaption: "カッシーニが撮影した土星",
    destinations: {
      missions: "ミッション",
      upcoming: "打ち上げ予定",
      images: "宇宙の画像"
    }
  },
  home: {
    dispatches: "NASAとJAXAの最新情報",
    stories: "地球のその先から届くニュース",
    feedsUnavailable: "NASAとJAXAの最新情報を取得できませんでした",
    checkBack: "現在、公式フィードに接続できません。しばらくしてからもう一度お試しください。",
    fromAgencies: "NASAとJAXAから",
    viewAll: "すべて見る",
    noMoreStories: "ほかのニュースはありません",
    whatsNext: "次のイベント",
    fullSchedule: "予定をすべて見る",
    eventsUnavailable: "今後のイベントを取得できませんでした",
    noLaunchesInWindow: "現在の表示期間に、確定したNASAまたはJAXAの打ち上げ予定はありません。",
    inFocus: "注目のミッション",
    allMissions: "すべてのミッション"
  },
  latest: {
    title: "NASAとJAXAのニュース",
    searchPlaceholder: "ニュースを検索",
    sourceFilter: "機関で絞り込み",
    categoryFilter: "カテゴリで絞り込み",
    clearFilters: "絞り込みを解除",
    pagination: "ニュースのページ",
    previous: "前へ",
    next: "次へ",
    results: (start: number, end: number, total: number) => `全${total}件のうち ${start}〜${end}件`,
    noMatches: "条件に一致するニュースがありません",
    filterHint: "絞り込み条件を変えてお試しください。",
    queryHint: (query: string) => "「" + query + "」に一致するニュースがありません。検索語や絞り込み条件を変えてお試しください。"
  },
  news: {
    back: "最新ニュースに戻る",
    loadFailed: "記事を読み込めませんでした",
    retryHint: "もう一度お試しいただくか、最新ニュースに戻ってください。",
    excerpt: "公式記事の抜粋",
    excerptUnavailable: "抜粋を取得できませんでした。下記の公式記事をご覧ください。",
    noExcerpt: "抜粋を取得できませんでした。詳しくは公式記事をご覧ください。",
    japaneseOnly: "このプレスリリースは日本語で公開されています。詳しくは公式記事をご覧ください。",
    publishedVia: (feed: string, source: string) =>
      feed + "で配信された記事です。全文は" + source + "の公式サイトでご覧いただけます。",
    readArticle: "公式記事を読む",
    showOriginal: "見出しと抜粋の原文を表示",
    readJapanese: "全文を日本語で読む",
    readGoogleTranslation: "全文を日本語で読む（Google 翻訳）"
  },
  missions: {
    title: "宇宙ミッション",
    description: "NASAとJAXAの探査計画、宇宙望遠鏡、ロケットを知る。",
    spotlight: "注目のミッション",
    nasaAndPartners: "NASAと国際共同ミッション",
    jaxa: "JAXAのミッション",
    profile: "ミッションを見る",
    officialLogo: (agency: string) => `${agency}の公式ロゴを見る`,
    back: "ミッション一覧に戻る",
    officialSite: "公式サイト",
    relatedNews: "関連ニュース"
  },
  upcoming: {
    title: "今後の打ち上げ予定",
    next: "次の予定",
    schedule: "打ち上げタイムライン",
    viewEvent: "予定の詳細を見る",
    noLaunches: "NASA・JAXAの打ち上げ予定は現在ありません",
    checkSchedules: "最新情報はNASAの公式イベントカレンダーでも確認できます。",
    nasaSchedule: "NASA公式カレンダー",
    attribution: "打ち上げデータ提供元はThe Space DevsのLaunch Library 2（thespacedevs.com）です。",
    localDates: "時刻は日本標準時（JST）で表示します。"
  },
  event: {
    back: "予定一覧に戻る",
    label: "イベント",
    vehicleImage: "機体の参考画像",
    archivePhoto: "資料写真・アルテミスI",
    countdown: "カウントダウン",
    localDate: "打ち上げ予定",
    dateUnconfirmed: "日時未定",
    yearHalf: (year: number, half: 1 | 2) => `${year}年${half === 1 ? "上半期" : "下半期"}`,
    kind: "種類",
    location: "場所",
    description: "概要",
    source: "情報源",
    agencySchedule: (agency: string) => `${agency}の公式予定`,
    watchWebcast: "公式配信を見る",
    nasaLive: "NASA Live",
    jaxaChannel: "JAXA公式チャンネル",
    addToCalendar: "カレンダーに追加",
    googleCalendar: "Google カレンダー",
    appleCalendar: "Appleカレンダー",
    calendarWebAction: "Webで開く",
    calendarFileAction: ".icsファイルをダウンロード",
    outlookCalendarFile: "Outlook用の .ics をダウンロード",
    calendarNote: "追加時点の打ち上げ時刻を保存します。最新の時刻はCOSMOSで確認できます。",
    inProgress: "進行中・予定未定",
    units: { days: "日", hours: "時間", minutes: "分", seconds: "秒" }
  },
  images: {
    title: "宇宙の画像",
    searchPlaceholder: "NASAの画像を検索",
    topicsLabel: "画像のテーマ",
    topics: { nebula: "星雲", galaxy: "銀河", moon: "月", mars: "火星" },
    clearSearch: "ギャラリーに戻る",
    pictureOfDay: "最新の天体写真",
    apodUnavailable: "NASAの最新の天体写真を取得できませんでした。",
    savedImage: "前回保存した画像を表示しています。",
    gallery: "ギャラリー",
    library: "NASA画像・動画ライブラリ",
    libraryUnavailable: "NASA画像ライブラリを取得できませんでした。",
    noImages: "画像が見つかりませんでした",
    searchHint: "別の検索語でお試しください。",
    videoNotice: "今日のNASAの特集は動画です。下記の公式ページから視聴できます。",
    credit: "クレジット",
    photoAlt: "NASAの宇宙画像",
    translating: "写真のタイトルと説明を翻訳中…",
    readSource: "公式ページを見る"
  },
  search: {
    title: "ニュースとミッションを探す",
    hint: "ニュースとミッションが検索結果に表示されます。情報源や日付も確認できます。",
    news: "ニュース",
    noResults: (query: string) => "「" + query + "」に一致する結果がありません"
  },
  settings: {
    language: "表示言語",
    theme: "表示テーマ",
    themes: { dark: "ダーク", light: "ライト" },
    about: "COSMOSについて",
    description: "COSMOSは、NASAとJAXAの公式フィードやAPIから最新の公開情報を集めています。日本語表示では、記事の見出しと抜粋を日本語で読めます。記事ページでは、公式情報をもとに選択した言語でAI要約を生成できます。要約にはAIで生成したことを表示します。内容に誤りが含まれる場合は、各記事の公式リンクから確認できます。",
    sources: "情報源",
    visit: "開く",
    independence: "COSMOSはNASAやJAXAから独立した非公式アプリです。NASAのコンテンツは米国では一般に著作権の対象外ですが、JAXAの報道資料にはJAXAの利用条件が適用されます。重要な日時やミッションの詳細は各機関の公式サイトでご確認ください。"
  },
  sources: {
    nasaReleases: "NASAプレスリリース（RSS）",
    nasaLatest: "NASA最新記事（RSS）",
    nasaArtemis: "NASAアルテミス計画（RSS）",
    nasaStation: "NASA宇宙ステーション（RSS）",
    jaxaReleases: "JAXAプレスリリース・英語版（RSS）",
    apod: "NASA今日の天体写真（RSS）",
    nasaImages: "NASA画像・動画ライブラリ（API）",
    launchLibrary: "The Space DevsのLaunch Library 2（API）"
  },
  sourceErrors: {
    feedsPartial: (agencies: string) => `${agencies}の情報の一部が更新されていません。`,
    news: (agency: string, feed: string) => agency + "の最新情報を取得できませんでした（" + feed + "）",
    events: (agency: string) => agency + "の今後のイベントを取得できませんでした"
  },
  time: {
    savedData: "前回保存したデータを表示中",
    justNow: "たった今",
    yesterday: "昨日",
    minutesAgo: (count: number) => count + "分前",
    hoursAgo: (count: number) => count + "時間前",
    daysAgo: (count: number) => count + "日前",
    updatedNow: "たった今更新",
    updatedMinutes: (count: number) => count + "分前に更新",
    updatedHours: (count: number) => count + "時間前に更新",
    updatedToday: "今日更新"
  },
  category: {
    Launch: "打ち上げ",
    Mission: "ミッション",
    Science: "科学",
    ISS: "ISS",
    "Space Telescope": "宇宙望遠鏡",
    Earth: "地球",
    Moon: "月",
    Mars: "火星",
    Astronomy: "天文学",
    Aeronautics: "航空",
    General: "その他"
  },
  missionStatus: {
    Upcoming: "予定",
    Active: "進行中",
    Extended: "延長ミッション",
    Completed: "完了"
  },
  agency: {
    NASA: "NASA",
    JAXA: "JAXA",
    International: "国際共同",
    Commercial: "民間"
  },
  eventKind: {
    Launch: "打ち上げ",
    Spacewalk: "船外活動",
    Docking: "ドッキング",
    Flyby: "フライバイ",
    Landing: "着陸",
    Milestone: "マイルストーン"
  },
  notFound: {
    title: "ページが見つかりませんでした",
    home: "ホームに戻る"
  }
};

export const messages: Record<Locale, typeof en> = { en, ja };
