
import type { Metadata } from "next";

import ProfitCalculator from "./ProfitCalculator";
import ProfitGuide from "./ProfitGuide";

export const metadata: Metadata = {
  title: "利益計算ツール",

  description:
    "売上高、変動費、固定費から限界利益、限界利益率、概算利益、概算利益率を簡単に計算できる無料ツールです。個人事業主、中小企業、フリーランス、ネットショップ運営者の利益管理に役立ちます。",

  alternates: {
    canonical: "/profit-calculator",
    languages: {
      "ja-JP": "/profit-calculator",
      "en-US": "/en/profit-calculator",
      "x-default": "/profit-calculator",
    },
  },

  openGraph: {
    title: "利益計算ツール",
    description:
      "売上高、変動費、固定費から限界利益と利益率を計算できる無料ビジネスツール。",
    url: "/profit-calculator",
    siteName: "BizTools",
    locale: "ja_JP",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "利益計算ツール",
    description:
      "売上高、変動費、固定費から限界利益、概算利益、利益率を簡単に計算。",
  },
};

export default function ProfitCalculatorPage() {
  return (
    <main
      style={{
        maxWidth: 1000,
        margin: "0 auto",
        padding: "clamp(24px, 6vw, 70px) clamp(16px, 2vw, 24px)",
      }}
    >
      <section>
        <h1
          style={{
            fontSize: "clamp(30px, 4.8vw, 54px)",
            fontWeight: 800,
            color: "#111827",
            lineHeight: 1.25,
            paddingTop: "6px",
          }}
        >
          利益計算ツール
        </h1>

        <p
          style={{
            marginTop: "clamp(16px, 2.2vw, 24px)",
            fontSize: "clamp(16px, 1.8vw, 20px)",
            lineHeight: 1.8,
            color: "#6B7280",
            maxWidth: "760px",
          }}
        >
          売上高、変動費、固定費から限界利益、
          限界利益率、概算利益、概算利益率を
          簡単に計算できます。
          起業家、個人事業主、フリーランス、
          中小企業、ネットショップ運営者のための
          無料ビジネス計算ツールです。
        </p>
      </section>

      <ProfitCalculator lang="ja" />

      <ProfitGuide lang="ja" />
    </main>
  );
}
