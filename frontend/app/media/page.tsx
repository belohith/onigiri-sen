"use client";
import Header from "../components/Header";
import { useEffect, useState } from "react";
import { useLang } from "../context/LangContext";

type MediaItem = {
  category: "tv" | "print" | "podcast" | "radio" | "online" | "print & online";
  articleLang: "en" | "ja" | "both";
  outlet: string;
  outletJa?: string;
  titleEn: string;
  titleJa: string;
  descEn: string;
  descJa: string;
  date: string;
  dateJa?: string;
  href: string;
  paywalled?: boolean;
  // Several destinations (e.g. Spotify / Apple Podcasts / YouTube): shown as a row of buttons instead of making the whole card a link
  links?: { label: string; href: string }[];
};



const media: MediaItem[] = [
  {
    category: "online",
    articleLang: "both",
    outlet: "Onigiri Sen",
    titleEn: "Press Release — Onigiri Sen Expands to Los Angeles at T&T Chino Hills",
    titleJa: "プレスリリース — シアトル発「Onigiri Sen」、T&T Chino Hills店でロサンゼルスに初上陸",
    descEn: "Official press release for Onigiri Sen's Los Angeles-area debut at T&T Supermarket Chino Hills (Crossroads Marketplace), its third West Coast market. Dec. 10, 2026.",
    descJa: "T&T Supermarket Chino Hills店(Crossroads Marketplace内)での販売開始に関する公式プレスリリース。米国西海岸3エリア目の拠点です。2026年12月10日。",
    date: "10 December 2026",
    dateJa: "2026年12月10日",
    href: "/press/los-angeles-launch",
  },
  {
    category: "radio",
    articleLang: "en",
    outlet: "Hot Stove Society Radio (KIRO Radio)",
    titleEn: "Rina Oike Joins Tom Douglas on Hot Stove Society Radio",
    titleJa: "尾池里奈が、トム・ダグラス氏のラジオ番組「Hot Stove Society」に出演",
    descEn: "Founder & CEO Rina Oike joins Tom Douglas on KIRO Radio's Hot Stove Society (\"Onigiri On the Go\" episode) to share the story behind Onigiri Sen, show how to open our packaging live on air, and talk about our ingredients sourced directly from Japan, especially our nori.",
    descJa: "創業者・CEOの尾池里奈が、KIROラジオの「Hot Stove Society」(「Onigiri On the Go」の回)に出演しました。Onigiri Senを始めたきっかけや、パッケージの開け方を生放送で実演したほか、日本から直接仕入れている素材(特に海苔)へのこだわりを語っています。ポッドキャストは44分から、YouTubeは43分38秒から。",
    date: "28 November 2026",
    href: "https://mynorthwest.com/podcast_player?a=5da70526-7987-4124-af5c-ac772d50a6d0&n=Hot+Stove+Radio&i=1738&site=kiro",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/podcast-chapter/7ygWZdhrFVszFEhPCvGzcu" },
      { label: "Apple Podcasts", href: "https://podcasts.apple.com/us/podcast/hot-stove-radio/id503308704?i=1000804565032" },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=aK1UDCqU5cw&t=2618s" },
    ],
  },
  {
    category: "print & online",
    articleLang: "ja",
    outlet: "Lighthouse (California)",
    outletJa: "ライトハウス（カリフォルニア版）",
    titleEn: "My Turning Point — Lighthouse California Interview with CEO Rina Oike",
    titleJa: "私の転機 ― ライトハウス カリフォルニア版 創業者インタビュー",
    descEn: "California's Japanese community magazine Lighthouse features an interview with Founder & CEO Rina Oike in its \"My Turning Point\" (Watashi no Tenki) column, sharing her journey launching Onigiri Sen in the U.S. and expanding fresh, authentic Japanese onigiri across the U.S.",
    descJa: "カリフォルニアの日本語情報誌『ライトハウス』の連載企画「私の転機」にて、創業者・CEOの尾池里奈のインタビューが掲載されました。アメリカでの起業のきっかけや、毎朝作りたての本格おにぎりを広める想いについてお話ししています。",
    date: "24 November 2026",
    dateJa: "2026年11月24日",
    href: "https://magazine.us-lighthouse.com/publication/?i=873990&p=46&view=issueViewer",
  },
  {
    category: "online",
    articleLang: "both",
    outlet: "Onigiri Sen",
    titleEn: "Press Release — Onigiri Sen Brings Fresh Onigiri to T&T's New San Francisco Store",
    titleJa: "プレスリリース — 毎朝つくりたての本格おにぎり「Onigiri Sen」、T&Tサンフランシスコ新店に初上陸",
    descEn: "Official press release for Onigiri Sen's launch at T&T Supermarket San Francisco (City Center), with six flavors including the debut of Mentaiko Mayo. Nov. 5, 2026.",
    descJa: "T&T Supermarket サンフランシスコ店（San Francisco City Center内）での販売開始と、新フレーバー「明太子マヨ」の初登場に関する公式プレスリリース。2026年11月5日。",
    date: "5 November 2026",
    href: "/press/san-francisco-launch",
  },
  {
    category: "radio",
    articleLang: "en",
    outlet: "Hot Stove Radio (KIRO Radio 97.3 FM)",
    titleEn: "Tom Douglas Names Onigiri Sen His Taste of the Week",
    titleJa: "トム・ダグラス氏が「Taste of the Week(今週のおすすめ)」にOnigiri Senを選出",
    descEn: "Tom Douglas, James Beard Award winner and host of KIRO Radio's Hot Stove Society, names Onigiri Sen his Taste of the Week and praises our packaging. Starts at 6:47 (podcast) or 9:15 (YouTube).",
    descJa: "ジェームズ・ビアード賞受賞のシェフで、KIROラジオの番組「Hot Stove Society」のホストを務めるトム・ダグラス氏が、Onigiri Senを今週のおすすめに選び、パッケージの工夫を絶賛しました。ポッドキャストは6分47秒から、YouTubeは9分15秒から。",
    date: "10 October 2026",
    href: "https://open.spotify.com/episode/5AM1dgxFwPkgmiazId8Mmz?si=PXOPHZBZSEi8bMl86LMn8g",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/episode/5AM1dgxFwPkgmiazId8Mmz?si=PXOPHZBZSEi8bMl86LMn8g" },
      { label: "Apple Podcasts", href: "https://podcasts.apple.com/us/podcast/hot-stove-society-the-return-of-the/id503308704?i=1000795179333" },
      { label: "YouTube", href: "https://www.youtube.com/live/dpltTSF65JM?si=xZKVGkIBFMOKFL5t&t=555s" },
    ],
  },
  {
    category: "print & online",
    articleLang: "en",
    outlet: "Seattle Magazine",
    titleEn: "Onigiri on the Rise — Seattle Magazine Spotlight",
    titleJa: "急成長するおにぎりブランド — Seattle Magazineでの特集掲載",
    descEn: "Seattle Magazine covers Onigiri Sen's rapid growth, featuring an interview with CEO Rina Oike on starting from a 75-sq-ft kitchen, commitment to premium ingredients, and expanding to California.",
    descJa: "Seattle MagazineがOnigiri Senの急成長を特集。CEO尾池里奈のインタビューを通じ、75平方フィートの小さなキッチンからのスタート、厳選素材へのこだわり、カリフォルニア進出について紹介されています。",
    date: "31 August 2026",
    href: "https://seattlemag.com/lifestyle/shop-local/onigiri-on-the-rise/",
  },
  {
    category: "online" as const,
    articleLang: "both" as const,
    outlet: "Onigiri Sen",
    titleEn: "Press Release — Onigiri Sen Makes Bay Area Debut in San Jose",
    titleJa: "プレスリリース — Onigiri Sen、サンノゼに初上陸",
    descEn: "Official press release for the Onigiri Sen California launch at T&T Supermarket San Jose, June 18, 2026.",
    descJa: "T&T Supermarket サンノゼ店でのOnigiri Senカリフォルニア進出に関する公式プレスリリース。2026年6月18日。",
    date: "18 June 2026",
    href: "/press/california-launch",
  },
  {
    category: "online",
    articleLang: "en",
    outlet: "Silicon Valley Business Journal",
    titleEn: "Seattle onigiri brand expands to Silicon Valley with wholesale-only model",
    titleJa: "シアトル発おにぎりブランド、卸売専業モデルでシリコンバレーに進出",
    descEn: "The Silicon Valley Business Journal covers Onigiri Sen's expansion into the Bay Area, spotlighting the brand's wholesale-only approach and launch at T&T Supermarket San Jose.",
    descJa: "Silicon Valley Business Journalが、Onigiri Senのベイエリア進出と卸売専業モデルによるT&T Supermarketサンノゼ店でのローンチを特集しました。",
    date: "15 June 2026",
    href: "https://www.bizjournals.com/sanjose/news/2026/06/15/onigiri-sen-san-jose-t-t-supermarket-wholesale.html",
    paywalled: true,
  },
  {
    category: "online",
    articleLang: "ja",
    outlet: "Jungle City",
    titleEn: "Mother's Day Gift Guide and Seattle Picnic Guide",
    titleJa: "母の日ギフトガイドとシアトルピクニックガイド",
    descEn: "Jungle City's Mother's Day and Seattle picnic feature includes Onigiri Sen as a recommended pick for outdoor dining and gifting in the Seattle area.",
    descJa: "Jungle Cityの母の日・シアトルピクニック特集で、シアトルエリアのアウトドアダイニングとギフトの一つとしておにぎり千が紹介されました。",
    date: "4 May 2026",
    href: "https://www.junglecity.com/enjoy/gifts-for-mothers-day/#index_id20",
  },
  {
    category: "tv",
    articleLang: "en",
    outlet: "KING 5 News",
    titleEn: "Onigiri Sen goes viral for Japanese grab-and-go snack - New Day NW",
    titleJa: "シアトルのスタートアップが日本のおにぎりを太平洋岸北西部へ",
    descEn: "KING 5 Evening feature on Onigiri Sen's journey from a 75sqft kitchen to PCC shelves across the Seattle area.",
    descJa: "KING 5イブニングが、75平方フィートのキッチンからシアトル全域のPCC棚までのおにぎり千の歩みを特集。",
    date: "27 April 2026",
    href: "https://www.king5.com/video/entertainment/television/programs/new-day-northwest/onigiri-sen-goes-viral-for-japanese-grab-and-go-snack-new-day-nw/281-70888a26-d765-4dc6-8aac-8bb6f97d982a",
  },
  {
    category: "online",
    articleLang: "both",
    outlet: "Jungle City",
    titleEn: "Rina Oike on Building a Japanese Food Brand in America",
    titleJa: "尾池里奈 — アメリカで日本の食ブランドを築く",
    descEn: "An in-depth interview with founder Rina Oike on culture, entrepreneurship, and why onigiri is the perfect American convenience food.",
    descJa: "創業者・尾池里奈が文化、起業家精神、そしておにぎりが最高のアメリカのコンビニエンスフードである理由を語る深掘りインタビュー。",
    date: "30 March 2026",
    href: "https://www.junglecity.com/eat/eat-more/onigiri-sen-rina-oike/",
  },
  {
    category: "online",
    articleLang: "en",
    outlet: "Lookout Landing",
    titleEn: "What to Eat at T-Mobile Park in 2026",
    titleJa: "2026年、Tモバイルパークで食べるべきもの",
    descEn: "Lookout Landing's guide to the best ballpark food at T-Mobile Park features Onigiri Sen as a must-try option for the 2026 Mariners season.",
    descJa: "Lookout Landingの2026年マリナーズシーズンのTモバイルパーク必食ガイドにおにぎり千が掲載されました。",
    date: "25 March 2026",
    href: "https://www.lookoutlanding.com/t-mobile-park/140695/what-to-eat-at-t-mobile-park-in-2026",
  },
  {
    category: "online",
    articleLang: "en",
    outlet: "Seattle Weekly",
    titleEn: "2026 Mariners Menu Preview: Best Food at T-Mobile Park",
    titleJa: "2026年マリナーズメニュープレビュー：Tモバイルパークのベストフード",
    descEn: "Seattle Weekly's preview of the 2026 Mariners season menu spotlights Onigiri Sen among the top new food offerings at T-Mobile Park.",
    descJa: "Seattle Weeklyの2026年マリナーズシーズンメニュープレビューで、Tモバイルパークの新メニューの一つとしておにぎり千が紹介されました。",
    date: "18 March 2026",
    href: "https://www.seattleweekly.com/2026/03/18/2026-mariners-menu-preview-best-food-at-t-mobile-park/",
  },
  {
    category: "online",
    articleLang: "ja",
    outlet: "Soy Source",
    titleEn: "Japanese Soul Food Onigiri is Taking Over Seattle!",
    titleJa: "日本のソウルフード、おにぎりがシアトルを席巻！",
    descEn: "Japanese-language publication Soy Source covers the rise of Onigiri Sen and how traditional Japanese onigiri is resonating with Seattle's food culture.",
    descJa: "日本語メディアのSoy Sourceが、おにぎり千の台頭と日本の伝統的なおにぎりがシアトルの食文化に響いている様子を取り上げました。",
    date: "26 March 2025",
    href: "https://soysource.net/food/feature1-03282025/",
  },
];

const langLabel: Record<"en"|"ja"|"both", { label: string; labelJa: string; color: string; bg: string }> = {
  en:   { label: "EN",    labelJa: "EN",    color: "#1a3a6a", bg: "#dce8ff" },
  ja:   { label: "JP",    labelJa: "日本語", color: "#6a1a1a", bg: "#ffe8e8" },
  both: { label: "EN/JP", labelJa: "EN/日本語", color: "#4a2a6a", bg: "#ede8ff" },
};

const categoryLabel: Record<MediaItem["category"], { en: string; ja: string; color: string; bg: string }> = {
  tv:      { en: "TV / Video", ja: "テレビ・動画",  color: "#7a4a00", bg: "#fde8b0" },
  print:   { en: "Print",      ja: "印刷媒体",      color: "#1a4a30", bg: "#d4edda" },
  "print & online": { en: "Print & Online", ja: "誌面・オンライン", color: "#2a6a8a", bg: "#e0f0f8" },
  podcast: { en: "Podcast",    ja: "ポッドキャスト", color: "#4a2a7a", bg: "#e8d8f8" },
  radio:   { en: "Radio / Podcast", ja: "ラジオ / ポッドキャスト", color: "#1f5f5b", bg: "#d6f0ec" },
  online:  { en: "Online",     ja: "オンライン",    color: "#7a2020", bg: "#fde8e8" },
};

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0 }}>
      <line x1="7" y1="17" x2="17" y2="7"/>
      <polyline points="7 7 17 7 17 17"/>
    </svg>
  );
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

export default function MediaPage() {
  const { t, lang } = useLang();
  const isMobile = useIsMobile();

  return (
    <>
      <Header />
      <main style={{ fontFamily:"DM Sans, sans-serif", background:"#fff9f5" }}>

        {/* ── HERO ── */}
        <section style={{ padding: isMobile ? "56px 24px 36px" : "72px 80px 48px", textAlign:"center" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#ed7e80", borderRadius:999, padding:"6px 20px", fontSize:11, fontWeight:700, letterSpacing:2, color:"#fff", marginBottom:20, textTransform:"uppercase" as const }}>
            {t("PRESS & MEDIA","プレス・メディア")}
          </div>
          <h1 style={{ fontWeight:900, fontSize: isMobile ? 26 : 36, color:"#6f471c", margin:"0 0 16px", lineHeight:1.2 }}>
            {t("Onigiri Sen in the News","Onigiri Sen のメディア掲載")}
          </h1>
          <p style={{ color:"#8a6a4a", fontSize: isMobile ? 14 : 15, maxWidth:520, margin:"0 auto", lineHeight:1.8 }}>
            {t(
              "From local TV features to national food publications — follow our journey as we bring Japan's favorite everyday meal to America.",
              "地元テレビの特集から全国の食メディアまで——日本の日常食をアメリカへ届ける私たちの歩みをご覧ください。"
            )}
          </p>
        </section>

        {/* ── PRESS ENQUIRY BANNER ── */}
        <section style={{
          margin: isMobile ? "0 16px 36px" : "0 80px 56px",
          background:"#ffefc8",
          borderRadius:20,
          padding: isMobile ? "24px 20px" : "28px 40px",
          display:"flex",
          flexDirection: isMobile ? "column" : "row" as const,
          alignItems: isMobile ? "flex-start" : "center",
          justifyContent:"space-between",
          gap:16,
        }}>
          <div>
            <div style={{ fontWeight:800, fontSize: isMobile ? 15 : 17, color:"#6f471c", marginBottom:6 }}>
              {t("Press Enquiries","報道関係のお問い合わせ")}
            </div>
            <p style={{ color:"#8a6a4a", fontSize:14, margin:0 }}>
              {t("For interview requests, press kits, and high-res images, reach out directly.","インタビュー依頼、プレスキット、高解像度画像については直接ご連絡ください。")}
            </p>
          </div>
          <a
            href="/contact"
            style={{ display:"inline-block", background:"#6f471c", color:"#fff", padding:"12px 28px", borderRadius:999, fontWeight:700, fontSize:14, textDecoration:"none", flexShrink:0 }}
          >
            {t("Contact Press Team →","プレス担当に連絡 →")}
          </a>
        </section>

        {/* ── MEDIA LIST ── */}
        <section style={{ padding: isMobile ? "0 16px 64px" : "0 80px 100px" }}>
          <div style={{ display:"flex", flexDirection:"column" as const, gap:12 }}>

                     {media.map((item) => {
              const cat = categoryLabel[item.category];
              const multiLink = !!item.links?.length;
              // A card with several links can't itself be a link (no nested <a>), so it becomes a plain wrapper
              const Wrapper = multiLink ? "div" : "a";
              const wrapperProps = multiLink
                ? {}
                : { href: item.href, target: "_blank", rel: "noopener noreferrer" };
              return (
                <Wrapper
                  key={item.titleEn}
                  {...wrapperProps}
                  style={{ textDecoration:"none" }}
                >
                  <div
                    style={{
                      background:"#fff",
                      borderRadius:20,
                      padding: isMobile ? "20px 16px" : "28px 32px",
                      display:"grid",
                      gridTemplateColumns: isMobile ? "1fr" : "auto 1fr auto",
                      gap: isMobile ? "12px 0" : "0 28px",
                      alignItems:"center",
                      border:"1.5px solid #f0e4d4",
                      cursor: multiLink ? "default" : "pointer",
                      transition:"border-color 0.2s, box-shadow 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = "#ed7e80";
                      (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 20px rgba(237,126,128,0.12)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = "#f0e4d4";
                      (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                    }}
                  >
                    {/* On mobile: outlet + category pill + date in a row */}
                    {isMobile ? (
                      <div style={{ display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" as const }}>
                        <div style={{ fontWeight:800, fontSize:13, color:"#6f471c" }}>{lang === "ja" && item.outletJa ? item.outletJa : item.outlet}</div>
                        <div style={{ background:cat.bg, color:cat.color, fontSize:10, fontWeight:700, borderRadius:999, padding:"2px 8px" }}>
                          {lang === "ja" ? cat.ja : cat.en}
                        </div>
                        <div style={{ fontSize:11, color:"#bbb", fontWeight:500 }}>{lang === "ja" && item.dateJa ? item.dateJa : item.date}</div>
                        <div style={{ background:langLabel[item.articleLang].bg, color:langLabel[item.articleLang].color, fontSize:9, fontWeight:700, borderRadius:999, padding:"2px 8px" }}>
                          {lang === "ja" ? langLabel[item.articleLang].labelJa : langLabel[item.articleLang].label}
                        </div>
                        {item.paywalled && (
                          <div style={{ background:"#f5f5f5", color:"#888", fontSize:9, fontWeight:700, borderRadius:999, padding:"2px 8px" }}>🔒 Paywall</div>
                        )}
                      </div>
                    ) : (
                      /* Desktop: outlet column */
                      <div style={{ textAlign:"center" as const, minWidth:100 }}>
                        <div style={{ fontWeight:800, fontSize:14, color:"#6f471c", marginBottom:6, lineHeight:1.3 }}>{lang === "ja" && item.outletJa ? item.outletJa : item.outlet}</div>
                        <div style={{ fontSize:11, color:"#bbb", fontWeight:500 }}>{lang === "ja" && item.dateJa ? item.dateJa : item.date}</div>
                        <div style={{ display:"inline-block", marginTop:8, background:cat.bg, color:cat.color, fontSize:10, fontWeight:700, borderRadius:999, padding:"3px 10px" }}>
                          {lang === "ja" ? cat.ja : cat.en}
                        </div>
                        <div style={{ display:"inline-block", marginTop:6, background:langLabel[item.articleLang].bg, color:langLabel[item.articleLang].color, fontSize:9, fontWeight:700, borderRadius:999, padding:"2px 8px" }}>
                          {lang === "ja" ? langLabel[item.articleLang].labelJa : langLabel[item.articleLang].label}
                        </div>
                        {item.paywalled && (
                          <div style={{ display:"inline-block", marginTop:6, background:"#f5f5f5", color:"#888", fontSize:9, fontWeight:700, borderRadius:999, padding:"2px 8px" }}>🔒 Paywall</div>
                        )}
                      </div>
                    )}

                    {/* Title + desc */}
                    <div>
                      <div style={{ fontWeight:800, fontSize: isMobile ? 14 : 16, color:"#2a2a2a", marginBottom:6, lineHeight:1.4 }}>
                        {lang === "ja" ? item.titleJa : item.titleEn}
                      </div>
                      <p style={{ color:"#8a6a4a", fontSize:13, lineHeight:1.75, margin:0 }}>
                        {lang === "ja" ? item.descJa : item.descEn}
                      </p>
                      {multiLink && (
                        <div style={{ display:"flex", flexWrap:"wrap" as const, gap:8, marginTop:12 }}>
                          {item.links!.map((l) => (
                            <a
                              key={l.label}
                              href={l.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ display:"inline-flex", alignItems:"center", gap:6, background:"#fff4ef", color:"#c45a5c", border:"1.5px solid #f6c9c5", borderRadius:999, padding:"6px 14px", fontSize:12, fontWeight:700, textDecoration:"none" }}
                            >
                              {l.label}
                              <ExternalIcon />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Arrow — shown when the whole card is one link */}
                    <div style={{ color:"#ed7e80", display:"flex", alignItems: isMobile ? "flex-end" : "center", justifyContent: isMobile ? "flex-end" : "center" }}>
                      {!multiLink && <ExternalIcon />}
                    </div>
                  </div>
                </Wrapper>
              );
            })}
          </div>
        </section>

      </main>
    </>
  );
}