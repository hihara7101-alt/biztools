import type { Metadata } from "next";

import PricingCalculator from "@/app/(ja)/pricing-calculator/PricingCalculator";
import PricingGuide from "@/app/(ja)/pricing-calculator/PricingGuide";

export const metadata: Metadata = {
  title: "Pricing Calculator",

  alternates: {
    canonical: "https://uttacca.com/en/pricing-calculator",
    languages: {
      "ja-JP": "https://uttacca.com/pricing-calculator",
      "en-US": "https://uttacca.com/en/pricing-calculator",
      "x-default": "https://uttacca.com/pricing-calculator",
    },
  },
  description:
    "Calculate the best selling price based on your costs and desired profit margin. Free pricing calculator for entrepreneurs, freelancers and small businesses.",
};

export default function PricingCalculatorPage() {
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
            lineHeight: 1.15,
          }}
        >
          Pricing Calculator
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
          Calculate the ideal selling price based on your product cost,
          desired profit margin and tax rate. Perfect for online sellers,
          freelancers and small businesses.
        </p>
      </section>

      <PricingCalculator />

      <PricingGuide />
    </main>
  );
}