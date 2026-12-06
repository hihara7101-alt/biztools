import type { Metadata } from "next";

import ProfitCalculator from "@/app/(ja)/profit-calculator/ProfitCalculator";
import ProfitGuide from "@/app/(ja)/profit-calculator/ProfitGuide";

export const metadata: Metadata = {
  title: "Profit Calculator",

  description:
    "Free Profit Calculator for entrepreneurs and small businesses. Calculate estimated profit, estimated profit margin, contribution margin and contribution margin ratio instantly.",

  keywords: [
    "profit calculator",
    "estimated profit calculator",
    "contribution margin ratio calculator",
    "profit margin calculator",
    "business profit calculator",
    "contribution margin calculator",
    "small business calculator",
  ],

  alternates: {
    canonical: "https://uttacca.com/en/profit-calculator",

    languages: {
  "en-US": "https://uttacca.com/en/profit-calculator",
  "ja-JP": "https://uttacca.com/profit-calculator",
  "x-default": "https://uttacca.com/profit-calculator",
},
  },

  openGraph: {
    title: "Profit Calculator | BizTools",

    description:
      "Calculate estimated profit, estimated profit margin, contribution margin and contribution margin ratio instantly.",

    url: "https://uttacca.com/en/profit-calculator",

    siteName: "BizTools",

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Profit Calculator | BizTools",

    description:
      "Free business profit calculator for entrepreneurs and small businesses.",
  },
};

export default function ProfitCalculatorPage() {
  return (
    <main
      style={{
        maxWidth: 1000,
        margin: "0 auto",
        padding: "50px 24px 80px",
      }}
    >
      <section>
        <h1
          style={{
            fontSize: "54px",
            fontWeight: 800,
            color: "#111827",
            lineHeight: 1.15,
          }}
        >
          Profit Calculator
        </h1>

        <p
          style={{
            marginTop: "24px",
            fontSize: "20px",
            lineHeight: 1.8,
            color: "#6B7280",
            maxWidth: "760px",
          }}
        >
          Calculate estimated profit, estimated profit margin, contribution margin, and contribution margin ratio
          in seconds. Built for entrepreneurs, freelancers, online sellers,
          and small business owners.
        </p>
      </section>

      <ProfitCalculator lang="en" />

      <ProfitGuide lang="en" />
    </main>
  );
}