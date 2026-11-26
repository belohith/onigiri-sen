"use client";
import Header from "../../components/Header";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "../../context/LangContext";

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

type Flavor = { name: string; isNew?: boolean; desc: string; allergens: string; claims?: string };
type Copy = {
  date: string;
  headline: string;
  dek: string;
  // Each section: optional heading + paragraphs
  sections: { heading?: string; paragraphs: string[] }[];
  quote: string;
  quoteBy: string;
  flavorsHeading: string;
  flavors: Flavor[];
  allergensLabel: string;
  allergenNotice: string;
  detailsHeading: string;
  details: { label: string; value: string }[];
  factSheets: string;
  contactHeading: string;
  contact: { label: string; value: string; href: string }[];
  back: string;
};

const en: Copy = {
  date: "Dec. 10, 2026",
  headline: "Onigiri Sen Expands to Los Angeles, Opening Its Third West Coast Market at T&T Chino Hills",
  dek: "The Seattle-born onigiri brand launches a local Los Angeles kitchen to deliver five morning-fresh flavors, starting Dec. 10",
  sections: [
    {
      paragraphs: [
        "CHINO HILLS, Calif. — Dec. 10, 2026 — Onigiri Sen, the Seattle-born Japanese onigiri brand, opens its third West Coast market today with its Los Angeles-area debut at T&T Supermarket's new Chino Hills store (Crossroads Marketplace, 13021 Peyton Drive). Following Seattle and the Bay Area, the brand has built a local Los Angeles kitchen to supply the store. Starting at the 9 a.m. grand opening, Onigiri Sen offers five flavors in the deli, led by its #1 bestseller, Spicy Tuna Mayo.",
        "Each morning, the Los Angeles kitchen prepares fresh onigiri for delivery to the store: a satisfying, portable meal for the workday, the errand run, or the family table.",
      ],
    },
    {
      heading: "From Seattle to Southern California",
      paragraphs: [
        "Founded in Seattle in 2024, Onigiri Sen built a following at PCC Community Markets, Town & Country Markets, and T-Mobile Park before expanding to California at T&T Supermarket San Jose in June 2026. It became one of the top sellers in the San Jose deli, and T&T asked for more production. After its San Francisco debut in November, the brand set up the Los Angeles kitchen and delivery operation to bring the same morning-fresh quality to Southern California.",
      ],
    },
    {
      heading: "About the brand",
      paragraphs: [
        "To recreate the quality of Japanese convenience-store onigiri in the U.S., Onigiri Sen focuses on ingredients, craft, and freshness. Each onigiri is shaped with machines from FUJISEIKI, the world's No. 1 maker of onigiri-forming equipment, for a soft, hand-pressed texture, and wrapped in Ariake nori from Omoriya, grown in Japan's Ariake Sea, the country's premier nori-growing region. A peel-and-wrap film keeps the nori separate from the rice until you open it, so the nori stays crisp.",
        "Founder and CEO Rina Oike, in her 20s, came from Kagawa, Japan, as an international student to earn her degree in the U.S. Noticing how few wholesome, convenient grab-and-go options there were in a country full of fast food, she started Onigiri Sen in Seattle in 2024 to bring the everyday food she grew up with to American shoppers. The company's mission is \"Bringing Onigiri into American Daily Life.\"",
      ],
    },
  ],
  quote:
    "\"Bringing Onigiri Sen to Los Angeles—a region where Japanese food culture is so deeply appreciated and diners have discerning palates—is both an exciting milestone and a longtime dream for us. Building on the incredible response we've seen in Seattle, San Jose, and San Francisco, we're thrilled to offer Angelenos an easy, satisfying everyday meal made fresh every morning.\"",
  quoteBy: "Rina Oike, founder and CEO, Onigiri Sen",
  flavorsHeading: "Flavors at T&T Chino Hills",
  flavors: [
    { name: "Spicy Tuna Mayo", desc: "A bold blend of Japanese chili pepper, rich Japanese mayo, and savory tuna. Our #1 flavor.", allergens: "Egg, Fish (Tuna), Sesame" },
    { name: "Yuzu Salmon", desc: "Wild Alaskan salmon with refreshing, citrusy yuzu.", allergens: "Egg, Fish (Salmon), Sesame" },
    { name: "Salmon", desc: "Wild Alaskan salmon with a gentle touch of sea salt.", allergens: "Fish (Salmon)" },
    { name: "Shrimp Mayo", desc: "Plump, juicy shrimp tossed in creamy Japanese mayo.", allergens: "Egg, Fish (Tuna, Round Herring), Crustacean Shellfish (Shrimp), Soy, Wheat" },
    { name: "Shredded Pork (Pork Furikake)", desc: "Savory pork floss with seaweed-sesame seasoning (furikake), creamy Japanese mayo, and sweet corn.", allergens: "Egg, Soy, Wheat, Sesame" },
  ],
  allergensLabel: "Allergens",
  allergenNotice:
    "Allergen notice: Our products are prepared in a shared kitchen facility that handles wheat and other major allergens. Due to the potential risk of cross-contact during preparation, we cannot guarantee that any item is 100% allergen-free.",
  detailsHeading: "Launch details",
  details: [
    { label: "When", value: "Thursday, Dec. 10, 2026. T&T grand opening; doors open at 9 a.m. (opening ceremony at 8 a.m.)" },
    { label: "Where", value: "Deli section at T&T Supermarket Chino Hills (Crossroads Marketplace), 13021 Peyton Drive, Chino Hills, CA 91709" },
    { label: "Price", value: "Prices vary by retailer. Please check in store." },
    { label: "Freshness", value: "Made every morning in a Los Angeles-area kitchen and delivered to the store." },
  ],
  factSheets: "Fact sheets",
  contactHeading: "Press contact",
  contact: [
    { label: "Email", value: "contact@onigirisen.jp", href: "mailto:contact@onigirisen.jp" },
    { label: "Phone", value: "(206) 445-8086", href: "tel:2064458086" },
    { label: "Instagram", value: "@onigirisen.jp", href: "https://www.instagram.com/onigirisen.jp/" },
  ],
  back: "Back to Press & Media",
};

const ja: Copy = {
  date: "2026年12月10日",
  headline: "シアトル発「Onigiri Sen」、ロサンゼルスへ。米国西海岸3エリア目の拠点がT&T Chino Hills店に誕生",
  dek: "ロサンゼルス地域にキッチンを新設、12月10日のオープンから毎朝つくりたてのおにぎり全5種を店舗へ直送",
  sections: [
    {
      paragraphs: [
        "カリフォルニア州チノヒルズ、2026年12月10日 — シアトル発の本格おにぎりブランド「Onigiri Sen」は、本日12月10日(木)にグランドオープンしたT&T Supermarket Chino Hills店(Crossroads Marketplace内)で、ロサンゼルス地域での販売を初めて開始しました。ワシントン州(シアトル周辺)、北カリフォルニア(サンノゼ・サンフランシスコ)に続く、米国西海岸3エリア目の拠点です。ロサンゼルス地域に新設したキッチンで毎朝つくりたてのおにぎりを製造し、一番人気の「スパイシーツナマヨ」を含む全5種類を、店舗へ直送します。",
      ],
    },
    {
      heading: "シアトルから南カリフォルニアへ",
      paragraphs: [
        "Onigiri Senは2024年のシアトル創業以来、地元のグローサリーストアやスタジアムでファンを拡大し、2026年6月にT&Tサンノゼ店でカリフォルニアに初進出しました。サンノゼ店ではデリ売場でトップクラスの人気となってT&Tから増産の依頼を受け、11月にはサンフランシスコにも拡大しました。ベイエリアでの大きな反響を受け、ロサンゼルス地域にも現地の製造・配送体制を構築し、今回の初上陸が実現しました。",
      ],
    },
    {
      heading: "ブランドについて",
      paragraphs: [
        "日本のコンビニで親しまれてきたおにぎりの味わいを、そのままアメリカの日常へ。Onigiri Senは、素材・機械・鮮度の3つを軸に、日本の品質を再現しています。海苔は有明海産(大森屋)で、海苔とごはんを分ける「3ステップ開封」フィルムが、開ける瞬間までパリッとした食感と磯の香りを守ります。成形には、世界No.1のおにぎり成形機メーカー・不二精機の機械を使い、手で握ったようなふんわりとした口あたりに仕上げています。",
        "創業者の尾池里奈(20代)は、香川県から米国の大学へ留学した際、ファストフードがあふれる一方で、忙しい毎日の中で「本当に食べたい」と思える手軽で満足感のある日本の食事が少ないことに気づきました。「幼少期から親しんだ本物の味をアメリカに届けたい」という思いから、2024年にシアトルでOnigiri Senを設立しました。ミッションは「おにぎりをアメリカの日常へ」です。",
      ],
    },
  ],
  quote:
    "「日本食文化が深く愛され、食への関心が高いロサンゼルス地域にお届けできることは、私たちにとって大きな挑戦であり、念願でもありました。シアトル、サンノゼ、サンフランシスコで『毎朝つくりたての本物のおにぎり』に寄せられた想像以上の反響を力に、ロサンゼルスの皆様にも、日本のコンビニのように手軽で心満たされる日常の一食をお届けしたいと考えています。」",
  quoteBy: "尾池 里奈、創業者兼CEO",
  flavorsHeading: "T&T Chino Hills店のフレーバー(全5種)",
  flavors: [
    { name: "スパイシーツナマヨ(Spicy Tuna Mayo)", desc: "日本の唐辛子を使ったこだわりの辛みと、日本のマヨネーズ、ツナを合わせた一番人気。", allergens: "Egg, Fish (Tuna), Sesame" },
    { name: "柚子サーモン(Yuzu Salmon)", desc: "天然のアラスカ産サーモンに、爽やかな柚子の香りを合わせた風味豊かなフレーバー。", allergens: "Egg, Fish (Salmon), Sesame" },
    { name: "鮭(Salmon)", desc: "天然のアラスカ産サーモンに、ほどよい塩けを効かせた定番。", allergens: "Fish (Salmon)" },
    { name: "海老マヨ(Shrimp Mayo)", desc: "ぷりぷりのエビを、日本のマヨネーズで和えた濃厚な味わい。", allergens: "Egg, Fish (Tuna, Round Herring), Crustacean Shellfish (Shrimp), Soy, Wheat" },
    { name: "Shredded Pork(Pork Furikake)", desc: "旨みたっぷりの肉でんぶに、日本のふりかけ、マヨネーズ、甘いコーンを混ぜ合わせた甘じょっぱい味わい。", allergens: "Egg, Soy, Wheat, Sesame" },
  ],
  allergensLabel: "Allergens",
  allergenNotice:
    "すべての商品は、小麦などの主要アレルゲンを扱う共用のキッチンで製造しています。調理中の接触(コンタミネーション)の可能性があるため、アレルゲンが完全に含まれないことは保証できません。",
  detailsHeading: "ローンチ詳細",
  details: [
    { label: "日時", value: "2026年12月10日(木)グランドオープン。開店 午前9:00(午前8:00よりオープニングセレモニー)" },
    { label: "場所", value: "T&T Supermarket Chino Hills店(Crossroads Marketplace内)、13021 Peyton Drive, Chino Hills, CA 91709" },
    { label: "価格", value: "価格は店頭でご確認ください" },
    { label: "鮮度", value: "毎朝ロサンゼルス地域のキッチンで製造し、店舗へ直送" },
  ],
  factSheets: "ファクトシート",
  contactHeading: "プレスコンタクト",
  contact: [
    { label: "メール", value: "contact@onigirisen.jp", href: "mailto:contact@onigirisen.jp" },
    { label: "電話", value: "(206) 445-8086", href: "tel:2064458086" },
    { label: "Instagram", value: "@onigirisen.jp", href: "https://www.instagram.com/onigirisen.jp/" },
  ],
  back: "プレス・メディアに戻る",
};

const FACT_SHEET_EN = "/press/onigirisen-factsheet-la-en-20261210.pdf";
const FACT_SHEET_JA = "/press/onigirisen-factsheet-la-ja-20261210.pdf";

export default function LosAngelesLaunchPressRelease() {
  const { lang } = useLang();
  const isMobile = useIsMobile();
  const c = lang === "ja" ? ja : en;

  const p = { color: "#3a2a1a", fontSize: isMobile ? 14 : 16, lineHeight: 1.9, margin: "0 0 18px" } as const;
  const h2 = { fontWeight: 800, fontSize: isMobile ? 18 : 21, color: "#6f471c", margin: "10px 0 14px" } as const;

  return (
    <>
      <Header />
      <main style={{ fontFamily: "DM Sans, sans-serif", background: "#fff", marginTop: 72 }}>

        {/* ── HERO ── */}
        <section style={{ background: "#fff9f5", padding: isMobile ? "48px 24px 32px" : "64px 80px 40px", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#ed7e80", borderRadius: 999, padding: "6px 18px", fontSize: 11, fontWeight: 700, letterSpacing: 2, color: "#fff", marginBottom: 18, textTransform: "uppercase" as const }}>
            PRESS RELEASE
          </div>
          <div style={{ color: "#bbb", fontSize: 13, fontWeight: 600, marginBottom: 14 }}>{c.date}</div>
          <h1 style={{ fontWeight: 900, fontSize: isMobile ? 22 : 32, color: "#6f471c", margin: "0 auto", lineHeight: 1.35, maxWidth: 760 }}>
            {c.headline}
          </h1>
          <p style={{ color: "#8a6a4a", fontSize: isMobile ? 15 : 18, fontWeight: 600, lineHeight: 1.6, margin: "16px auto 0", maxWidth: 700 }}>
            {c.dek}
          </p>
        </section>

        {/* ── BODY ── */}
        <section style={{ padding: isMobile ? "28px 24px 56px" : "40px 80px 80px", maxWidth: 800, margin: "0 auto" }}>

          {c.sections.map((s, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              {s.heading && <h2 style={h2}>{s.heading}</h2>}
              {s.paragraphs.map((t) => (
                <p key={t.slice(0, 24)} style={p}>{t}</p>
              ))}
            </div>
          ))}

          {/* Quote */}
          <div style={{ background: "#ffefc8", borderRadius: 20, padding: isMobile ? "24px 22px" : "32px 36px", margin: "8px 0 32px" }}>
            <p style={{ color: "#6f471c", fontSize: isMobile ? 15 : 17, lineHeight: 1.85, fontStyle: "italic", margin: "0 0 14px" }}>
              {c.quote}
            </p>
            <div style={{ fontWeight: 800, fontSize: 14, color: "#6f471c" }}>— {c.quoteBy}</div>
          </div>

          {/* Flavors */}
          <h2 style={h2}>{c.flavorsHeading}</h2>
          <div style={{ border: "1.5px solid #f0e4d4", borderRadius: 16, overflow: "hidden", marginBottom: 16 }}>
            {c.flavors.map((f, i) => (
              <div
                key={f.name}
                style={{
                  display: "grid",
                  gridTemplateColumns: isMobile ? "1fr" : "1fr 1.8fr",
                  gap: isMobile ? 4 : 16,
                  padding: isMobile ? "14px 16px" : "16px 24px",
                  borderBottom: i < c.flavors.length - 1 ? "1px solid #f0e4d4" : "none",
                  background: i % 2 === 0 ? "#fff" : "#fff9f5",
                }}
              >
                <div style={{ fontWeight: 800, color: "#6f471c", fontSize: 14, display: "flex", alignItems: "flex-start", gap: 8, flexWrap: "wrap" as const }}>
                  {f.name}
                  {f.isNew && (
                    <span style={{ background: "#ed7e80", color: "#fff", fontSize: 10, fontWeight: 800, letterSpacing: 1.2, borderRadius: 999, padding: "2px 9px" }}>NEW</span>
                  )}
                </div>
                <div style={{ color: "#5a4632", fontSize: 13, lineHeight: 1.7 }}>
                  {f.desc}
                  <div style={{ color: "#8a6a4a", fontSize: 12, marginTop: 4 }}>
                    {c.allergensLabel}: {f.allergens}
                    {f.claims && <> · <strong style={{ color: "#5a8a20", fontWeight: 700 }}>{f.claims}</strong></>}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p style={{ color: "#8a6a4a", fontSize: 12, lineHeight: 1.7, margin: "0 0 32px" }}>{c.allergenNotice}</p>

          {/* Launch details */}
          <h2 style={h2}>{c.detailsHeading}</h2>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "140px 1fr", gap: isMobile ? "6px 0" : "16px 24px", marginBottom: 32, fontSize: isMobile ? 14 : 15 }}>
            {c.details.map((d, i) => (
              <div key={d.label} style={{ display: "contents" }}>
                <div style={{ fontWeight: 800, color: "#6f471c", marginTop: isMobile && i > 0 ? 10 : 0 }}>{d.label}</div>
                <div style={{ color: "#3a2a1a", lineHeight: 1.8 }}>{d.value}</div>
              </div>
            ))}
          </div>

          {/* Fact sheets */}
          <div style={{ background: "#fff9f5", border: "1.5px solid #f0e4d4", borderRadius: 16, padding: isMobile ? "20px 18px" : "24px 28px", marginBottom: 32 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: "#6f471c", marginBottom: 14 }}>{c.factSheets}</div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" as const }}>
              <a href={FACT_SHEET_EN} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: "#ed7e80", color: "#fff", padding: "10px 20px", borderRadius: 999, fontWeight: 700, fontSize: 13, textDecoration: "none" }}>
                {lang === "ja" ? "メディア向けファクトシート(英語) →" : "Media Fact Sheet (English) →"}
              </a>
              <a href={FACT_SHEET_JA} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: "#fff", color: "#6f471c", border: "2px solid #e8d8b8", padding: "10px 20px", borderRadius: 999, fontWeight: 700, fontSize: 13, textDecoration: "none" }}>
                {lang === "ja" ? "メディア向けファクトシート(日本語) →" : "Media Fact Sheet (Japanese) →"}
              </a>
            </div>
          </div>

          {/* Contact */}
          <div style={{ textAlign: "center" as const, padding: isMobile ? "24px 0 8px" : "32px 0 8px" }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: "#6f471c", marginBottom: 12 }}>{c.contactHeading}</div>
            <div style={{ display: "flex", justifyContent: "center", gap: isMobile ? 8 : 20, flexDirection: isMobile ? "column" : "row", fontSize: 14 }}>
              {c.contact.map((x) => (
                <div key={x.label}>
                  <span style={{ color: "#8a6a4a" }}>{x.label}: </span>
                  <a href={x.href} target={x.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" style={{ color: "#ed7e80", fontWeight: 700, textDecoration: "none" }}>
                    {x.value}
                  </a>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 24 }}>
              <Link href="/media" style={{ color: "#bbb", fontSize: 13, textDecoration: "none" }}>← {c.back}</Link>
            </div>
          </div>

        </section>
      </main>
    </>
  );
}
