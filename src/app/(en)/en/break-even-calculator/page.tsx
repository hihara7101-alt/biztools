import type { Metadata } from "next";

import BreakEvenCalculator from "@/app/(ja)/break-even-calculator/BreakEvenCalculator";
import BreakEvenGuide from "@/app/(ja)/break-even-calculator/BreakEvenGuide";

export const metadata: Metadata = {
  title: "Break-even Calculator",

  description:
    "Calculate your break-even point, required sales volume, revenue, contribution margin, target profit, sales forecast, and margin of safety with our free business calculator.",

  keywords: [
    "break even calculator",
    "break even point calculator",
    "break even analysis",
    "break even revenue",
    "required sales volume",
    "contribution margin",
    "contribution margin ratio",
    "margin of safety",
    "target profit calculator",
    "sales forecast calculator",
    "fixed costs",
    "variable costs",
    "business planning calculator",
  ],

  alternates: {
    canonical: "/en/break-even-calculator",

    languages: {
      "ja-JP": "/break-even-calculator",
      "en-US": "/en/break-even-calculator",
      "x-default": "/break-even-calculator",
    },
  },

  openGraph: {
    title: "Break-even Calculator | BizTools",

    description:
      "Calculate your break-even point, required sales volume, target profit, revenue, and margin of safety with our free business calculator.",

    url: "/en/break-even-calculator",
    siteName: "BizTools",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Break-even Calculator | BizTools",

    description:
      "Calculate your break-even point, required revenue, target profit, and margin of safety using selling price, variable costs, and fixed costs.",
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
          Break-even Calculator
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
          Calculate the sales volume and revenue
          required to cover your business costs,
          along with your contribution margin and
          contribution margin ratio, using selling
          price, variable costs, and fixed costs.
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
          Determine the sales volume and revenue
          needed to achieve your target profit,
          estimate profit or loss based on your
          sales forecast, and evaluate your margin
          of safety. Use this free calculator for
          business planning, product development,
          pricing decisions, and profitability
          improvement.
        </p>
      </header>

      <BreakEvenCalculator lang="en" />

      <BreakEvenGuide lang="en" />
    </div>
  );
}