import ExampleTable from "@/components/ExampleTable";
import FormulaBox from "@/components/FormulaBox";
import FAQ from "@/components/FAQ";
import RelatedCalculators from "@/components/RelatedCalculators";

type Props = {
  lang?: "en" | "ja";
};

const ja = {
  title: "損益分岐点とは？",

  intro1:
    "損益分岐点とは、売上高と総費用が等しくなり、利益も損失も発生しない販売数量または売上高のことです。販売数量が損益分岐点を上回ると利益が発生し、下回ると損失が発生します。",

  intro2:
    "損益分岐点を把握することで、販売目標の設定、価格戦略、コスト削減、設備投資、事業計画などの経営判断に役立てることができます。",

  exampleTitle: "損益分岐点の計算例",

  rows: [
    {
      label: "販売価格（1個あたり）",
      value: "¥10,000",
    },
    {
      label: "変動費（1個あたり）",
      value: "¥4,000",
    },
    {
      label: "固定費合計",
      value: "¥600,000",
    },
    {
      label: "限界利益（1個あたり）",
      value: "¥6,000",
    },
    {
      label: "限界利益率",
      value: "60%",
    },
    {
      label: "変動費率",
      value: "40%",
    },
    {
      label: "損益分岐販売数",
      value: "100個",
    },
    {
      label: "必要売上高",
      value: "¥1,000,000",
    },
  ],

  exampleExplanation:
    "この条件では、100個を販売すると売上高が1,000,000円となり、変動費400,000円と固定費600,000円を回収できます。販売価格と費用が変わらなければ、101個目以降の販売から利益が発生します。",

  formulaTitle: "損益分岐点の計算式",

  formula:
    "損益分岐販売数 = 固定費 ÷ (販売価格 − 1個あたりの変動費)",

  formulaExplanation:
    "販売価格から1個あたりの変動費を差し引いた金額を限界利益といいます。固定費を1個あたりの限界利益で割ることで、損益分岐点の販売数量を計算できます。",

  roundingTitle: "販売数量の端数処理について",

  roundingText:
    "商品を整数単位で販売することを前提としているため、本ツールでは必要販売数を整数に切り上げます。例えば、固定費が610,000円、1個あたりの限界利益が6,000円の場合、計算上の損益分岐販売数は約101.67個ですが、固定費の回収には102個の販売が必要です。必要売上高も切り上げ後の販売数を基準に計算します。",

  metricsTitle: "限界利益と収益構造の見方",

  metrics: [
    {
      title: "限界利益",
      formula: "販売価格 − 1個あたりの変動費",
      description:
        "商品を1個販売するごとに、固定費の回収と利益の確保に充てられる金額です。",
    },
    {
      title: "限界利益率",
      formula: "限界利益 ÷ 販売価格 × 100",
      description:
        "売上高のうち、固定費の回収と利益の確保に充てられる割合です。",
    },
    {
      title: "変動費率",
      formula: "1個あたりの変動費 ÷ 販売価格 × 100",
      description:
        "売上高に占める変動費の割合です。限界利益率と変動費率の合計は100%になります。",
    },
  ],

  targetTitle: "目標利益から必要販売数を計算する方法",

  targetIntro:
    "損益分岐点は費用を回収するための基準ですが、事業を継続・成長させるためには、目標利益を設定することも重要です。",

  targetFormula:
    "必要販売数 = (固定費 + 目標利益) ÷ 1個あたりの限界利益",

  targetExample:
    "固定費600,000円、1個あたりの限界利益6,000円、目標利益300,000円の場合、必要販売数は150個です。販売価格が10,000円であれば、必要売上高は1,500,000円となります。",

  targetNote:
    "目標利益の達成に必要な販売数も整数に切り上げます。ここでの利益は入力された変動費と固定費を差し引いた概算利益であり、会計上の純利益とは異なります。",

  forecastTitle: "販売予測から利益・損失を確認する方法",

  forecastIntro:
    "予測販売数を入力することで、予定している販売数量でどの程度の売上高と利益を確保できるかを確認できます。",

  forecastFormula:
    "予測利益 = 予測販売数 × 1個あたりの限界利益 − 固定費",

  forecastRows: [
    {
      label: "予測販売数",
      value: "200個",
    },
    {
      label: "予測売上高",
      value: "¥2,000,000",
    },
    {
      label: "予測利益",
      value: "¥600,000",
    },
    {
      label: "損益分岐点との差",
      value: "+100個",
    },
    {
      label: "安全余裕率",
      value: "50%",
    },
  ],

  forecastExample:
    "一方、予測販売数が80個の場合、予測売上高は800,000円、予測損失は120,000円となります。販売計画が損益分岐点を下回る場合は、価格、費用、販売数量などの見直しが必要です。",

  safetyTitle: "安全余裕率とは？",

  safetyFormula:
    "安全余裕率 = (予測販売数 − 損益分岐販売数) ÷ 予測販売数 × 100",

  safetyIntro:
    "安全余裕率とは、予測販売数が損益分岐販売数に対してどの程度の余裕を持っているかを示す指標です。本ツールでは、整数に切り上げた損益分岐販売数を基準として計算します。",

  safetyItems: [
    {
      title: "プラスの場合",
      description:
        "予測販売数が損益分岐販売数を上回っています。50%の場合、予測販売数が50%減少すると、計算上の必要販売数に達します。",
    },
    {
      title: "0%の場合",
      description:
        "予測販売数が必要販売数と一致しています。端数の切り上げによって、少額の利益が発生する場合があります。",
    },
    {
      title: "マイナスの場合",
      description:
        "予測販売数が必要販売数を下回っています。80個の販売予測に対して必要販売数が100個の場合、安全余裕率はマイナス25%です。",
    },
  ],

  safetyNote:
    "予測販売数が0個の場合、安全余裕率は計算できないため「—」と表示します。安全余裕率は販売計画の余裕を示す指標であり、将来の利益を保証するものではありません。",

  whyTitle: "損益分岐点を活用した経営改善",

  improvements: [
    {
      title: "販売価格の見直し",
      description:
        "需要や変動費が変わらない場合、販売価格を引き上げることで限界利益が増加し、必要販売数を減らすことができます。",
    },
    {
      title: "変動費の削減",
      description:
        "仕入価格、原材料費、梱包費、販売手数料などを見直し、1個あたりの限界利益を改善します。",
    },
    {
      title: "固定費の最適化",
      description:
        "家賃、固定人件費、システム利用料などを見直すことで、回収すべき固定費を削減できます。",
    },
    {
      title: "販売計画の改善",
      description:
        "損益分岐販売数と目標利益に必要な販売数を比較し、現実的な販売目標や販促計画を設定します。",
    },
  ],

  audienceTitle: "この計算ツールを活用できる方",

  audience: [
    "新規事業の採算性を確認したい起業家",
    "必要な顧客数を把握したいフリーランス",
    "商品ごとの販売計画を立てたいEC販売者",
    "価格設定や費用構造を見直したい中小企業",
    "経営管理や管理会計を学習している学生",
  ],

  assumptionsTitle: "計算上の前提と注意事項",

  assumptions: [
    "販売価格と1個あたりの変動費は一定と仮定しています。",
    "固定費は対象期間内で一定と仮定しています。",
    "固定費と販売数量は同じ対象期間で比較してください。",
    "販売価格は0より大きく、1個あたりの変動費を上回る必要があります。",
    "固定費が0で限界利益がプラスの場合、損益分岐販売数は0個となります。",
    "必要販売数は整数に切り上げ、予測販売数は整数として扱います。",
    "税金、金利、減価償却費など、入力していない費用は計算に含まれません。",
    "複数商品を扱う場合は、商品構成や限界利益の違いも考慮する必要があります。",
    "計算結果は事業計画の参考となる概算値であり、実際の利益や将来の業績を保証するものではありません。",
  ],

  faq: [
    {
      question: "損益分岐点とは何ですか？",
      answer:
        "売上高と総費用が等しくなり、利益も損失も発生しない販売数量または売上高のことです。",
    },
    {
      question: "限界利益とは何ですか？",
      answer:
        "販売価格から変動費を差し引いた金額です。固定費の回収と利益の確保に充てられます。",
    },
    {
      question: "固定費と変動費の違いは何ですか？",
      answer:
        "固定費は対象期間内の販売数量にかかわらず一定とみなす費用です。変動費は販売数量に応じて増減する費用です。",
    },
    {
      question: "損益分岐点を下げるにはどうすればよいですか？",
      answer:
        "その他の条件が一定であれば、販売価格の引き上げ、変動費の削減、固定費の削減によって損益分岐点を下げることができます。",
    },
    {
      question: "必要販売数はなぜ切り上げるのですか？",
      answer:
        "商品を整数単位で販売することを前提としているためです。端数を切り捨てると、固定費を十分に回収できない場合があります。",
    },
    {
      question: "目標利益を達成するための販売数は計算できますか？",
      answer:
        "はい。固定費と目標利益の合計を1個あたりの限界利益で割り、整数に切り上げることで必要販売数を計算できます。",
    },
    {
      question: "安全余裕率がマイナスの場合はどうなりますか？",
      answer:
        "予測販売数が損益分岐販売数を下回っていることを示します。販売価格、費用、販売計画などを見直す際の参考になります。",
    },
    {
      question: "変動費が販売価格以上の場合はどうなりますか？",
      answer:
        "限界利益が0以下となるため、販売数量を増やしても固定費の回収に充てられる利益は増えません。本ツールでは警告を表示し、計算結果を非表示にします。",
    },
  ],

  relatedCalculators: [
    {
      title: "利益計算ツール",
      href: "/profit-calculator",
    },
    {
      title: "価格設定ツール",
      href: "/pricing-calculator",
    },
    {
      title: "売上目標計算ツール",
      href: "/sales-target-calculator",
    },
  ],
};

const en = {
  title: "What Is the Break-even Point?",

  intro1:
    "The break-even point is the sales volume or revenue level at which total revenue equals total costs, resulting in neither profit nor loss. Sales above this point generate profit, while sales below it result in a loss.",

  intro2:
    "Understanding your break-even point helps you make informed decisions about sales targets, pricing strategies, cost reduction, equipment investment, and business planning.",

  exampleTitle: "Break-even Calculation Example",

  rows: [
    {
      label: "Selling Price per Unit",
      value: "$100",
    },
    {
      label: "Variable Cost per Unit",
      value: "$40",
    },
    {
      label: "Total Fixed Costs",
      value: "$6,000",
    },
    {
      label: "Contribution per Unit",
      value: "$60",
    },
    {
      label: "Contribution Margin Ratio",
      value: "60%",
    },
    {
      label: "Variable Cost Ratio",
      value: "40%",
    },
    {
      label: "Break-even Units",
      value: "100 units",
    },
    {
      label: "Required Revenue",
      value: "$10,000",
    },
  ],

  exampleExplanation:
    "Under these assumptions, selling 100 units generates $10,000 in revenue, covering $4,000 in variable costs and $6,000 in fixed costs. If prices and costs remain unchanged, profit begins with the 101st unit sold.",

  formulaTitle: "Break-even Formula",

  formula:
    "Break-even Units = Fixed Costs ÷ (Selling Price − Variable Cost per Unit)",

  formulaExplanation:
    "Contribution per unit is the selling price minus the variable cost per unit. Dividing fixed costs by contribution per unit gives the theoretical break-even sales volume.",

  roundingTitle: "Why Required Sales Units Are Rounded Up",

  roundingText:
    "This calculator assumes that products or services are sold in whole units. Required sales quantities are therefore rounded up to the next whole unit when necessary. For example, with fixed costs of $6,100 and a contribution of $60 per unit, the theoretical break-even quantity is approximately 101.67 units. You must sell 102 units to cover your fixed costs. Required revenue is calculated using this rounded sales quantity.",

  metricsTitle: "Understanding Contribution Margin and Unit Economics",

  metrics: [
    {
      title: "Contribution per Unit",
      formula: "Selling Price − Variable Cost per Unit",
      description:
        "The amount each unit sold contributes toward covering fixed costs and generating profit.",
    },
    {
      title: "Contribution Margin Ratio",
      formula: "Contribution per Unit ÷ Selling Price × 100",
      description:
        "The percentage of revenue available to cover fixed costs and generate profit after variable costs have been deducted.",
    },
    {
      title: "Variable Cost Ratio",
      formula: "Variable Cost per Unit ÷ Selling Price × 100",
      description:
        "The percentage of revenue consumed by variable costs. The contribution margin ratio and variable cost ratio together equal 100%.",
    },
  ],

  targetTitle: "How to Calculate Sales Required for a Target Profit",

  targetIntro:
    "Breaking even is an important milestone, but businesses also need profit targets to support continued operations, investment, and growth.",

  targetFormula:
    "Required Units = (Fixed Costs + Target Profit) ÷ Contribution per Unit",

  targetExample:
    "If fixed costs are $6,000, contribution per unit is $60, and your target profit is $3,000, you need to sell 150 units. At a selling price of $100 per unit, the required revenue is $15,000.",

  targetNote:
    "Required sales units are rounded up to ensure that the calculated target profit is reached. Profit is an estimate after deducting the entered variable and fixed costs, rather than accounting net profit.",

  forecastTitle: "Forecasting Sales, Profit, and Loss",

  forecastIntro:
    "Enter your expected sales volume to estimate the revenue and profit or loss associated with your sales plan.",

  forecastFormula:
    "Forecast Profit = Forecast Units × Contribution per Unit − Fixed Costs",

  forecastRows: [
    {
      label: "Forecast Units",
      value: "200 units",
    },
    {
      label: "Forecast Revenue",
      value: "$20,000",
    },
    {
      label: "Forecast Profit",
      value: "$6,000",
    },
    {
      label: "Units Above Break-even",
      value: "+100 units",
    },
    {
      label: "Margin of Safety",
      value: "50%",
    },
  ],

  forecastExample:
    "Alternatively, if forecast sales are only 80 units, forecast revenue is $8,000 and the estimated loss is $1,200. When forecast sales fall below break-even, consider reviewing your pricing, costs, and sales plan.",

  safetyTitle: "What Is the Margin of Safety?",

  safetyFormula:
    "Margin of Safety = (Forecast Units − Break-even Units) ÷ Forecast Units × 100",

  safetyIntro:
    "The margin of safety measures how far forecast sales are above or below the required break-even sales volume. This calculator uses the rounded whole-unit break-even quantity when calculating the margin of safety.",

  safetyItems: [
    {
      title: "Positive Margin of Safety",
      description:
        "Forecast sales exceed the required break-even quantity. A margin of safety of 50% means forecast sales could decline by 50% before reaching the calculated minimum required sales quantity.",
    },
    {
      title: "Zero Margin of Safety",
      description:
        "Forecast sales equal the minimum required sales quantity. A small profit may still occur when the theoretical break-even quantity has been rounded up.",
    },
    {
      title: "Negative Margin of Safety",
      description:
        "Forecast sales are below the required break-even quantity. For example, forecast sales of 80 units against a break-even requirement of 100 units produce a margin of safety of -25%.",
    },
  ],

  safetyNote:
    "When forecast sales are zero, the margin of safety cannot be calculated and is displayed as a dash. The margin of safety is a planning indicator and does not guarantee future profitability.",

  whyTitle: "Using Break-even Analysis to Improve Your Business",

  improvements: [
    {
      title: "Review Your Selling Price",
      description:
        "If demand and variable costs remain unchanged, increasing the selling price improves contribution per unit and reduces the required break-even sales volume.",
    },
    {
      title: "Reduce Variable Costs",
      description:
        "Review purchasing costs, raw materials, packaging expenses, and sales commissions to improve contribution per unit.",
    },
    {
      title: "Optimize Fixed Costs",
      description:
        "Review rent, fixed salaries, software subscriptions, and other overhead expenses to reduce the fixed costs that must be recovered.",
    },
    {
      title: "Improve Your Sales Plan",
      description:
        "Compare break-even sales requirements with the sales volume needed to achieve your target profit. Use these results to establish realistic sales and marketing objectives.",
    },
  ],

  audienceTitle: "Who Should Use This Calculator?",

  audience: [
    "Entrepreneurs evaluating the profitability of a new business",
    "Freelancers estimating the number of clients required",
    "Online sellers planning product sales",
    "Small businesses reviewing pricing and cost structures",
    "Students learning business management and managerial accounting",
  ],

  assumptionsTitle: "Calculation Assumptions and Limitations",

  assumptions: [
    "Selling price and variable cost per unit are assumed to remain constant.",
    "Fixed costs are assumed to remain unchanged during the selected period.",
    "Fixed costs and sales quantities should relate to the same period.",
    "The selling price must be greater than zero and greater than the variable cost per unit.",
    "When fixed costs are zero and contribution per unit is positive, break-even sales volume is zero.",
    "Required sales quantities are rounded up, and forecast quantities are treated as whole units.",
    "Taxes, interest, depreciation, and other expenses not included in your inputs are excluded.",
    "Businesses selling multiple products should also consider product mix and differences in contribution margins.",
    "Results are estimates for business planning purposes and do not guarantee actual profits or future financial performance.",
  ],

  faq: [
    {
      question: "What is the break-even point?",
      answer:
        "The break-even point is the sales volume or revenue level at which total revenue equals total costs, resulting in neither profit nor loss.",
    },
    {
      question: "What is contribution margin?",
      answer:
        "Contribution per unit is the selling price minus the variable cost per unit. It represents the amount available to cover fixed costs and generate profit.",
    },
    {
      question: "What is the difference between fixed and variable costs?",
      answer:
        "Fixed costs are assumed to remain constant regardless of sales volume during the selected period. Variable costs increase or decrease with sales volume.",
    },
    {
      question: "How can I lower my break-even point?",
      answer:
        "All other conditions being equal, increasing selling prices, reducing variable costs, or reducing fixed costs can lower your break-even point.",
    },
    {
      question: "Why are required sales quantities rounded up?",
      answer:
        "The calculator assumes that products or services are sold in whole units. Rounding down could leave part of your fixed costs uncovered.",
    },
    {
      question: "Can I calculate the sales needed to achieve a target profit?",
      answer:
        "Yes. Add your target profit to fixed costs, divide the total by contribution per unit, and round up to the next whole unit when necessary.",
    },
    {
      question: "What does a negative margin of safety mean?",
      answer:
        "A negative margin of safety indicates that forecast sales are below the required break-even quantity. It can help identify when pricing, costs, or sales plans need to be reviewed.",
    },
    {
      question: "What happens if variable cost equals or exceeds the selling price?",
      answer:
        "Contribution per unit becomes zero or negative, meaning additional sales cannot generate a positive contribution toward fixed costs. The calculator displays a warning and hides the calculation results.",
    },
  ],

  relatedCalculators: [
    {
      title: "Profit Calculator",
      href: "/en/profit-calculator",
    },
    {
      title: "Pricing Calculator",
      href: "/en/pricing-calculator",
    },
    {
      title: "Sales Target Calculator",
      href: "/en/sales-target-calculator",
    },
  ],
};

const sectionStyle: React.CSSProperties = {
  marginTop: "60px",
};

const headingStyle: React.CSSProperties = {
  fontSize: "30px",
  fontWeight: 800,
  lineHeight: 1.4,
  color: "#111827",
};

const paragraphStyle: React.CSSProperties = {
  marginTop: "20px",
  fontSize: "17px",
  lineHeight: 1.9,
  color: "#374151",
};

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit, minmax(min(100%, 250px), 1fr))",
  gap: "20px",
  marginTop: "30px",
};

const cardStyle: React.CSSProperties = {
  background: "#F9FAFB",
  border: "1px solid #E5E7EB",
  borderRadius: "16px",
  padding: "25px",
  minWidth: 0,
};

const cardHeadingStyle: React.CSSProperties = {
  fontSize: "20px",
  fontWeight: 700,
  lineHeight: 1.5,
  color: "#111827",
};

const cardTextStyle: React.CSSProperties = {
  marginTop: "12px",
  fontSize: "16px",
  lineHeight: 1.8,
  color: "#4B5563",
};

const listStyle: React.CSSProperties = {
  marginTop: "25px",
  paddingLeft: "25px",
  fontSize: "17px",
  lineHeight: 2,
  color: "#374151",
};

export default function BreakEvenGuide({
  lang = "en",
}: Props) {
  const text = lang === "ja" ? ja : en;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: text.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <section
        style={{
          ...sectionStyle,
          marginTop: "70px",
        }}
      >
        <h2 style={headingStyle}>
          {text.title}
        </h2>

        <p style={paragraphStyle}>
          {text.intro1}
        </p>

        <p style={paragraphStyle}>
          {text.intro2}
        </p>
      </section>

      <FormulaBox
        title={text.formulaTitle}
        formula={text.formula}
        explanation={text.formulaExplanation}
      />

      <ExampleTable
        title={text.exampleTitle}
        rows={text.rows}
      />

      <p style={paragraphStyle}>
        {text.exampleExplanation}
      </p>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>
          {text.roundingTitle}
        </h2>

        <p style={paragraphStyle}>
          {text.roundingText}
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>
          {text.metricsTitle}
        </h2>

        <div style={gridStyle}>
          {text.metrics.map((item) => (
            <div
              key={item.title}
              style={cardStyle}
            >
              <h3 style={cardHeadingStyle}>
                {item.title}
              </h3>

              <p
                style={{
                  marginTop: "14px",
                  fontSize: "17px",
                  fontWeight: 700,
                  lineHeight: 1.8,
                  color: "#2563EB",
                  overflowWrap: "anywhere",
                }}
              >
                {item.formula}
              </p>

              <p style={cardTextStyle}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>
          {text.targetTitle}
        </h2>

        <p style={paragraphStyle}>
          {text.targetIntro}
        </p>

        <div
          style={{
            ...cardStyle,
            marginTop: "25px",
          }}
        >
          <p
            style={{
              fontSize: "20px",
              fontWeight: 700,
              lineHeight: 1.8,
              color: "#2563EB",
              overflowWrap: "anywhere",
            }}
          >
            {text.targetFormula}
          </p>
        </div>

        <p style={paragraphStyle}>
          {text.targetExample}
        </p>

        <p style={paragraphStyle}>
          {text.targetNote}
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>
          {text.forecastTitle}
        </h2>

        <p style={paragraphStyle}>
          {text.forecastIntro}
        </p>

        <div
          style={{
            ...cardStyle,
            marginTop: "25px",
          }}
        >
          <p
            style={{
              fontSize: "20px",
              fontWeight: 700,
              lineHeight: 1.8,
              color: "#2563EB",
              overflowWrap: "anywhere",
            }}
          >
            {text.forecastFormula}
          </p>
        </div>
      </section>

      <ExampleTable
        title={
          lang === "ja"
            ? "販売予測の計算例"
            : "Sales Forecast Example"
        }
        rows={text.forecastRows}
      />

      <p style={paragraphStyle}>
        {text.forecastExample}
      </p>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>
          {text.safetyTitle}
        </h2>

        <p style={paragraphStyle}>
          {text.safetyIntro}
        </p>

        <div
          style={{
            ...cardStyle,
            marginTop: "25px",
          }}
        >
          <p
            style={{
              fontSize: "20px",
              fontWeight: 700,
              lineHeight: 1.8,
              color: "#2563EB",
              overflowWrap: "anywhere",
            }}
          >
            {text.safetyFormula}
          </p>
        </div>

        <div style={gridStyle}>
          {text.safetyItems.map((item) => (
            <div
              key={item.title}
              style={cardStyle}
            >
              <h3 style={cardHeadingStyle}>
                {item.title}
              </h3>

              <p style={cardTextStyle}>
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <p style={paragraphStyle}>
          {text.safetyNote}
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>
          {text.whyTitle}
        </h2>

        <div style={gridStyle}>
          {text.improvements.map((item) => (
            <div
              key={item.title}
              style={cardStyle}
            >
              <h3 style={cardHeadingStyle}>
                {item.title}
              </h3>

              <p style={cardTextStyle}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>
          {text.audienceTitle}
        </h2>

        <ul style={listStyle}>
          {text.audience.map((item) => (
            <li key={item}>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>
          {text.assumptionsTitle}
        </h2>

        <div
          style={{
            ...cardStyle,
            marginTop: "25px",
          }}
        >
          <ul
            style={{
              ...listStyle,
              marginTop: 0,
              marginBottom: 0,
            }}
          >
            {text.assumptions.map((item) => (
              <li key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FAQ
        title={
          lang === "ja"
            ? "よくある質問"
            : "Frequently Asked Questions"
        }
        items={text.faq}
      />

      <RelatedCalculators
        title={
          lang === "ja"
            ? "関連する計算ツール"
            : "Related Calculators"
        }
        calculators={text.relatedCalculators}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />
    </>
  );
}