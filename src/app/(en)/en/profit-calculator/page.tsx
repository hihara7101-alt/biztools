
import type { Metadata } from "next";

import ProfitCalculator from "@/app/(ja)/profit-calculator/ProfitCalculator";
import ProfitGuide from "@/app/(ja)/profit-calculator/ProfitGuide";

export const metadata: Metadata = {
  title: "Profit Calculator | BizTools",

  description:
    "Use this free Profit Calculator to calculate estimated profit, profit margin, contribution margin and contribution margin ratio. Ideal for small businesses, freelancers and entrepreneurs.",

  keywords: [
    "profit calculator",
    "business profit calculator",
    "estimated profit calculator",
    "profit margin calculator",
    "contribution margin calculator",
    "contribution margin ratio calculator",
    "small business profit calculator",
    "freelance profit calculator",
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
      "Calculate estimated profit, profit margin, contribution margin and contribution margin ratio with this free business calculator.",

    url: "https://uttacca.com/en/profit-calculator",

    siteName: "BizTools",

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Profit Calculator | BizTools",

    description:
      "Free online Profit Calculator for small businesses, freelancers and entrepreneurs.",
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
          Calculate estimated profit, estimated profit margin,
          contribution margin, and contribution margin ratio
          in seconds. Built for entrepreneurs, freelancers,
          online sellers, and small business owners.
        </p>
      </section>

      <ProfitCalculator lang="en" />

      <ProfitGuide lang="en" />
    </main>
  );
}
