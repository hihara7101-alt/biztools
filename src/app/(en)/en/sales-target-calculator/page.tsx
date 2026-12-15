import type { Metadata } from "next";

import SalesTargetCalculator from "@/app/(ja)/sales-target-calculator/SalesTargetCalculator";
import SalesTargetGuide from "@/app/(ja)/sales-target-calculator/SalesTargetGuide";

export const metadata: Metadata = {
  title: "Sales Target Calculator | BizTools",
  description:
    "Calculate how many sales you need to reach your target profit. Free calculator for entrepreneurs, freelancers and small business owners.",
};

export default function SalesTargetCalculatorPage() {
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
          Sales Target Calculator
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
          Calculate the number of sales and revenue required to achieve
          your desired profit target. Perfect for business planning,
          budgeting and setting realistic sales goals.
        </p>
      </section>

      <SalesTargetCalculator />

      <SalesTargetGuide />
    </main>
  );
}