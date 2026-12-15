import type { Metadata } from "next";

import BreakEvenCalculator from "./BreakEvenCalculator";
import BreakEvenGuide from "./BreakEvenGuide";

export const metadata: Metadata = {
  title: "損益分岐点計算ツール",

  description:
    "販売価格・変動費・固定費から損益分岐点、必要販売数量、必要売上高、限界利益率を無料で計算。目標利益に必要な売上や販売予測、安全余裕率も確認できます。",

  keywords: [
    "損益分岐点",
    "損益分岐点計算",
    "損益分岐点計算ツール",
    "損益分岐点売上高",
    "必要販売数量",
    "限界利益",
    "限界利益率",
    "安全余裕率",
    "目標利益",
    "固定費",
    "変動費",
    "事業計画",
  ],

  alternates: {
    canonical: "/break-even-calculator",

    languages: {
      "ja-JP": "/break-even-calculator",
      "en-US": "/en/break-even-calculator",
      "x-default": "/break-even-calculator",
    },
  },

  openGraph: {
    title: "損益分岐点計算ツール | BizTools",

    description:
      "損益分岐点、必要販売数量、必要売上高、目標利益に必要な販売数量、安全余裕率を無料で計算できます。",

    url: "/break-even-calculator",
    siteName: "BizTools",
    locale: "ja_JP",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "損益分岐点計算ツール | BizTools",

    description:
      "固定費・変動費・販売価格から損益分岐点や目標利益に必要な売上高を無料で計算できます。",
  },
};

export default function BreakEvenCalculatorPage() {
  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "clamp(24px, 4vw, 40px) clamp(16px, 2vw, 20px) clamp(24px, 7vw, 80px)",
      }}
    >
      <header
        style={{
          marginBottom: "40px",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(30px, 4vw, 42px)",
            fontWeight: 900,
            lineHeight: 1.2,
            color: "#111827",
          }}
        >
          損益分岐点計算ツール
        </h1>

        <p
          style={{
            marginTop: "clamp(16px, 1.8vw, 20px)",
            fontSize: "clamp(16px, 1.8vw, 20px)",
            lineHeight: 1.8,
            color: "#4B5563",
            maxWidth: "850px",
          }}
        >
          販売価格・変動費・固定費を入力するだけで、
          赤字を回避するために必要な販売数量と売上高、
          限界利益、限界利益率を無料で計算できます。
        </p>

        <p
          style={{
            marginTop: "16px",
            fontSize: "clamp(15px, 1.5vw, 17px)",
            lineHeight: 1.8,
            color: "#6B7280",
            maxWidth: "850px",
          }}
        >
          目標利益の達成に必要な販売数量や売上高、
          販売予測に基づく概算利益・損失、安全余裕率も
          確認できます。起業、商品企画、価格設定、
          販売計画、事業の収益性改善にご活用ください。
        </p>
      </header>

      <BreakEvenCalculator lang="ja" />

      <BreakEvenGuide lang="ja" />
    </div>
  );
}