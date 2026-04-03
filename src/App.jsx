// GoalNavigator.jsx — HEI Fit Goal Navigator v95
import { useState, useEffect, useRef } from "react";

const DARK = "#1A2B2A";
const G = "#00A67E";
const WHITE = "#FFFFFF";
const BG = "#F5F3EE";
const MUTED = "#6B7280";
const BORDER = "#E5E2DB";
const CREAM = "#F7F5F0";
const TAN = "#F0EDE6";

function fmt(n) {
  return "$" + n.toLocaleString();
}

const GOALS = {
  renovate: {
    label: "Renovate my home",
    icon: "home",
    iconBg: "#DBEAFE",
    iconColor: "#2563EB",
    color: "#2563EB",
    heroBg: "#EEF4FF",
    heading: "Fund your renovation without adding a monthly payment",
    sub: "From emergency repairs to full remodels, access your equity in weeks with no restrictions on spend",
    browseSub: "Upgrade your space without stretching your monthly budget",
    heroStat: { figure: "$75K", label: "Avg renovation funded", count: "2,400+", countLabel: "Homeowners funded" },
    benefits: [
      { bold: "Keep your mortgage rate", rest: "Access equity without refinancing. Your existing rate stays exactly as-is" },
      { bold: "No monthly payments", rest: "Cash up front in exchange for a percentage of your home's future value and can settle anytime within your 10 year term" },
      { bold: "No spending restrictions", rest: "Spend it on the project that matters. No documentation required" },
    ],
    quote: {
      text: "I was able to eliminate all my debt, increase my credit score by lowering DTI, and am using the additional money to create a rental space on my property.",
      author: "Matthew",
      state: "CA",
    },
    tagsLabel: "Popular renovation projects",
    tags: ["Kitchen remodel", "Bathroom", "ADU / in-law suite", "Home addition", "Pool", "Roof / structural", "Efficiency upgrades", "Garage / shed"],
    calc: {
      label: "Renovation budget",
      desc: "See how much you could save compared to financing the same renovation with a HELOC at today's rates",
      min: 15000, max: 300000, step: 5000, defaultVal: 75000,
      outputLabel: "HELOC monthly interest you'd avoid (at 8.8% APR)",
      fn: (v) => Math.round((v * 0.088) / 12),
    },
    comparison: [
      { feature: "No monthly payments", hei: true, a1: false, a2: false, a3: false },
      { feature: "No DTI requirements", hei: true, a1: false, a2: false, a3: false },
      { feature: "No spending restrictions", hei: true, a1: false, a2: true, a3: false },
      { feature: "No income requirements", hei: true, a1: false, a2: false, a3: false },
    ],
    compLabels: ["HEI", "FHA 203(k)", "Home Equity Loan", "HELOC"],
    flexNote: "renovating your home",
  },
  debt: {
    label: "Pay down debt",
    icon: "card",
    iconBg: "#EDE9FE",
    iconColor: "#7C3AED",
    color: "#7C3AED",
    heroBg: "#F5F3FF",
    heading: "Pay off your debts without adding another monthly bill",
    sub: "Use your home equity to eliminate credit card debt, medical bills, auto loans, and more",
    browseSub: "Reduce what you owe each month without adding another monthly bill",
    heroStat: { figure: "$50K", label: "Common debt payoff amount", count: "3,100+", countLabel: "Homeowners funded" },
    benefits: [
      { bold: "No monthly payments", rest: "Cash up front in exchange for a percentage of your home's future value and can settle anytime within your 10 year term" },
      { bold: "No impact on credit score or DTI", rest: "During your Investment term, your financial standing stays intact" },
      { bold: "Keep your mortgage rate", rest: "No refinancing required" },
    ],
    quote: {
      text: "I was able to not only pay off my remaining debt faster, but I was also able to put more money into my savings.",
      author: "Elizabeth",
      state: "CA",
    },
    tagsLabel: "Common debts homeowners pay off",
    tags: ["Credit cards", "Medical bills", "Auto loans", "Student loans", "Personal loans", "Lines of credit"],
    calc: {
      label: "Total debt",
      desc: "Estimate how much you'd save in monthly payments by using an HEI instead of carrying this debt at typical interest rates",
      min: 15000, max: 300000, step: 5000, defaultVal: 50000,
      outputLabel: "Estimated monthly payments you'd eliminate",
      fn: (v) => Math.round((v * 0.22) / 12),
    },
    comparison: [
      { feature: "No monthly payments", hei: true, a1: false, a2: false, a3: false },
      { feature: "No DTI requirements", hei: true, a1: false, a2: false, a3: false },
      { feature: "No impact on credit score or DTI", hei: true, a1: false, a2: false, a3: false },
      { feature: "No income requirements", hei: true, a1: false, a2: false, a3: false },
    ],
    compLabels: ["HEI", "HELOC", "Credit Card", "Cash-Out Refi"],
    flexNote: "paying down debt",
  },
  retirement: {
    label: "Fund retirement",
    icon: "sun",
    iconBg: "#FEF3C7",
    iconColor: "#D97706",
    color: "#D97706",
    heroBg: "#FFFBEB",
    heading: "Put your home's value to work for the next chapter",
    sub: "Access your equity with no income or employment requirements and no need to sell your home",
    browseSub: "Put your home's value to work for the next chapter",
    heroStat: { figure: "$150K", label: "Typical retirement HEI", count: "1,800+", countLabel: "Homeowners funded" },
    benefits: [
      { bold: "No income or employment requirements", rest: "Qualification is equity-based. No pay stubs, no W2s" },
      { bold: "Keep your mortgage rate", rest: "Access equity without refinancing into today's higher rates" },
      { bold: "No spending restrictions", rest: "Supplement income, cover healthcare, help family. Use funds however you need" },
    ],
    quote: {
      text: "I wouldn't have been able to do one-tenth of what I've done with a reverse mortgage. A reverse mortgage is not geared toward the homeowner at all. This is.",
      author: "Brenda",
      state: "FL",
    },
    tagsLabel: "How retirees use their equity",
    tags: ["Supplement income", "Bridge to Social Security", "Cover healthcare", "Home modifications", "Travel", "Help family members"],
    calc: {
      label: "Annual income gap",
      desc: "See how many years of supplemental income a typical HEI could provide based on your annual shortfall",
      min: 5000, max: 100000, step: 5000, defaultVal: 25000,
      outputLabel: "Years of supplemental income (from $150K HEI)",
      fn: (v) => Math.round((150000 / v) * 10) / 10,
    },
    comparison: [
      { feature: "No monthly payments", hei: true, a1: false, a2: false, a3: true },
      { feature: "No income requirements", hei: true, a1: false, a2: false, a3: true },
      { feature: "No DTI requirements", hei: true, a1: false, a2: false, a3: true },
      { feature: "Keep your mortgage rate", hei: true, a1: true, a2: false, a3: false },
    ],
    compLabels: ["HEI", "HELOC", "Cash-Out Refi", "Reverse Mortgage"],
    flexNote: "funding retirement",
  },
  business: {
    label: "Fund my business",
    icon: "trend",
    iconBg: "#D1FAE5",
    iconColor: "#059669",
    color: "#059669",
    heroBg: "#ECFDF5",
    heading: "Use your home equity to launch or grow your business",
    sub: "No W2s, no business financials. Get capital based on your equity, not your business history",
    browseSub: "Turn your home equity into startup or growth capital",
    heroStat: { figure: "$100K", label: "Typical business funding", count: "900+", countLabel: "Homeowners funded" },
    benefits: [
      { bold: "No W2s or business documents", rest: "Your home equity is the qualification, not your business history" },
      { bold: "Preserve cash flow", rest: "No monthly payments during the term. Settle within 10 years" },
      { bold: "No direct impact on credit or DTI", rest: "Once invested, your Investment has no impact on your credit score or debt-to-income ratio, offering peace of mind without affecting your financial standing" },
    ],
    quote: {
      text: "I felt like they had my best interest in mind and I didn't have to hide the fact that I was an entrepreneur building a business.",
      author: "Jeff",
      state: "MA",
    },
    tagsLabel: "Business types homeowners have funded",
    tags: ["Startup funding", "Business expansion", "Franchise", "E-commerce", "Women-owned", "Minority-owned", "Inventory & equipment"],
    calc: {
      label: "Capital needed",
      desc: "Compare what you'd pay monthly on an SBA loan versus accessing the same amount through an HEI",
      min: 15000, max: 300000, step: 5000, defaultVal: 100000,
      outputLabel: "SBA loan monthly payment you'd avoid",
      fn: (v) => Math.round((v * 0.105 / 12) * (Math.pow(1 + 0.105 / 12, 120)) / (Math.pow(1 + 0.105 / 12, 120) - 1)),
    },
    comparison: [
      { feature: "No monthly payments", hei: true, a1: false, a2: false, a3: false },
      { feature: "No W2s or business docs", hei: true, a1: false, a2: false, a3: false },
      { feature: "No impact to credit or DTI", hei: true, a1: false, a2: false, a3: false },
      { feature: "No income requirements", hei: true, a1: false, a2: false, a3: false },
    ],
    compLabels: ["HEI", "SBA Loan", "Business Credit Line", "Merchant Cash Advance"],
    flexNote: "funding your business",
  },
  education: {
    label: "Fund education",
    icon: "book",
    iconBg: "#E0E7FF",
    iconColor: "#4F46E5",
    color: "#4F46E5",
    heroBg: "#EEF2FF",
    heading: "Invest in education without monthly payments",
    sub: "Access your equity as cash for tuition, housing, or any education-related expense",
    browseSub: "Invest in education without monthly payments",
    heroStat: { figure: "$60K", label: "Typical education funding", count: "700+", countLabel: "Homeowners funded" },
    benefits: [
      { bold: "Keep your mortgage rate", rest: "Access equity without refinancing into today's higher rates" },
      { bold: "No income requirements", rest: "Equity-based qualification. No pay stubs needed" },
      { bold: "Funding in weeks", rest: "Get funds when you need them, not months into the semester" },
    ],
    quote: {
      text: "An HEI provided me a way to help improve my home and help fund my daughter's college dreams. I am forever grateful.",
      author: "William",
      state: "FL",
    },
    tagsLabel: "Education expenses homeowners fund",
    tags: ["Tuition", "Student loans", "Room & board", "Graduate school", "Trade school", "Continuing education"],
    calc: {
      label: "Education costs",
      desc: "See the monthly student loan payment you'd avoid by funding education through an HEI instead",
      min: 15000, max: 200000, step: 5000, defaultVal: 60000,
      outputLabel: "Student loan monthly payment you'd avoid (at 6.5%)",
      fn: (v) => Math.round((v * 0.065 / 12) * (Math.pow(1 + 0.065 / 12, 120)) / (Math.pow(1 + 0.065 / 12, 120) - 1)),
    },
    comparison: [
      { feature: "No monthly payments", hei: true, a1: false, a2: false, a3: false },
      { feature: "No income requirements", hei: true, a1: false, a2: true, a3: false },
      { feature: "No spending restrictions", hei: true, a1: false, a2: false, a3: true },
      { feature: "Fast funding", hei: true, a1: false, a2: false, a3: false },
    ],
    compLabels: ["HEI", "Student Loans", "Personal Loan", "HELOC"],
    flexNote: "funding education",
  },
  life_event: {
    label: "Cover a life event",
    icon: "star",
    iconBg: "#FCE7F3",
    iconColor: "#DB2777",
    color: "#DB2777",
    heroBg: "#FDF2F8",
    heading: "Handle the unexpected without upending your finances",
    sub: "Medical costs, a family transition, a move. Get cash in weeks based on your equity",
    browseSub: "When life happens, your home equity can help",
    heroStat: { figure: "$40K", label: "Typical life event funding", count: "1,500+", countLabel: "Homeowners funded" },
    benefits: [
      { bold: "No monthly payments", rest: "Cash up front in exchange for a percentage of your home's future value and can settle anytime within your 10 year term" },
      { bold: "No restrictions on use", rest: "Medical, legal, family. Spend where it's needed" },
      { bold: "No income verification", rest: "Job change, caregiving gap? Equity-based qualification" },
    ],
    quote: {
      text: "The funds that I received have changed and improved my life such that I can now just worry about getting healthy and better from cancer and all the surgeries that I've had. They've given me my life back.",
      author: "Karen",
      state: "PA",
    },
    tagsLabel: "Life events homeowners have navigated",
    tags: ["Medical expenses", "Family transitions", "Moving costs", "Elder care", "Divorce settlement", "Growing family", "Emergency fund"],
    calc: {
      label: "Estimated home equity",
      desc: "Get a rough sense of how much equity you could access. HEIs typically allow up to 20% of your home's value",
      min: 100000, max: 1000000, step: 10000, defaultVal: 300000,
      outputLabel: "Rough equity access estimate (up to)",
      fn: (v) => Math.round(v * 0.20 / 1000) * 1000,
    },
    comparison: [
      { feature: "No monthly payments", hei: true, a1: false, a2: false, a3: false },
      { feature: "Access up to $600k", hei: true, a1: false, a2: false, a3: false },
      { feature: "No income requirements", hei: true, a1: false, a2: false, a3: false },
      { feature: "No spending restrictions", hei: true, a1: false, a2: false, a3: true },
    ],
    compLabels: ["HEI", "Personal Loan", "Credit Card", "HELOC"],
    flexNote: "covering a life event",
  },
  invest: {
    label: "Diversify my portfolio",
    icon: "layers",
    iconBg: "#CFFAFE",
    iconColor: "#0891B2",
    color: "#0891B2",
    heroBg: "#ECFEFF",
    heading: "Unlock equity to build wealth beyond your home",
    sub: "Convert a portion of your equity into cash without refinancing or giving up your rate",
    browseSub: "Unlock equity to build wealth beyond your home",
    heroStat: { figure: "$100K", label: "Typical investment HEI", count: "600+", countLabel: "Homeowners funded" },
    benefits: [
      { bold: "Keep your mortgage rate", rest: "Access equity without refinancing into today's higher rates" },
      { bold: "No monthly payments", rest: "Cash up front in exchange for a percentage of your home's future value and can settle anytime within your 10 year term" },
      { bold: "No income requirements", rest: "Equity-based qualification, regardless of income source" },
    ],
    quote: {
      text: "It's nice to have options. HEI doesn't lock you in; you can settle anytime, which I like.",
      author: "Sacco",
      state: "CA",
    },
    tagsLabel: "How homeowners diversify",
    tags: ["Investment property", "Stocks & bonds", "Down payment", "Alternative investments", "Rental property", "Second home"],
    calc: {
      label: "Investment amount",
      desc: "See what you'd pay annually in HELOC interest to access the same amount of capital",
      min: 15000, max: 300000, step: 5000, defaultVal: 100000,
      outputLabel: "HELOC interest you'd avoid annually (at 8.8%)",
      fn: (v) => Math.round(v * 0.088),
    },
    comparison: [
      { feature: "No monthly payments", hei: true, a1: false, a2: false, a3: false },
      { feature: "No income requirements", hei: true, a1: false, a2: false, a3: false },
      { feature: "Keep your mortgage rate", hei: true, a1: true, a2: false, a3: true },
      { feature: "No spending restrictions", hei: true, a1: false, a2: false, a3: true },
    ],
    compLabels: ["HEI", "HELOC", "Cash-Out Refi", "Margin Loan"],
    flexNote: "diversifying your portfolio",
  },
};

const Q1_OPTIONS = [
  { value: "home", label: "My home", hint: "Repairs, renovations, or making it work for my life", icon: "home", iconBg: "#DBEAFE", iconColor: "#2563EB" },
  { value: "finances", label: "My finances", hint: "Debt, major expenses, or getting on steadier ground", icon: "dollar", iconBg: "#D1FAE5", iconColor: "#059669" },
  { value: "wealth", label: "Building wealth", hint: "Retirement, investments, or growing what I have", icon: "trend", iconBg: "#FEF3C7", iconColor: "#D97706" },
  { value: "other", label: "Something else", hint: "I'm exploring options or not sure yet", icon: "star", iconBg: "#EDE9FE", iconColor: "#7C3AED" },
];

const Q2_MAP = {
  home: [
    { value: "renovate_big", label: "I want to make significant improvements", maps: "renovate" },
    { value: "maintain", label: "I need to handle repairs or maintenance", maps: "renovate" },
    { value: "life_home", label: "I'm going through a major life transition", maps: "life_event" },
  ],
  finances: [
    { value: "debt_reduce", label: "I'm carrying debt I want to pay down", maps: "debt" },
    { value: "cushion", label: "I want a financial safety net", maps: "life_event" },
    { value: "retire", label: "I'm planning for or already in retirement", maps: "retirement" },
  ],
  wealth: [
    { value: "biz", label: "I want to start or grow a business", maps: "business" },
    { value: "edu", label: "I'm funding education", maps: "education" },
    { value: "diversify", label: "I want to diversify beyond my home", maps: "invest" },
  ],
};

const WHY_Q1 = "We're all about helping you get more out of homeownership so you can get more out of life, no matter what that means to you";

function Icon({ name, size = 18, color = G }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
  const m = {
    home: <svg {...p}><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>,
    dollar: <svg {...p}><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" /></svg>,
    trend: <svg {...p}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>,
    card: <svg {...p}><rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" /></svg>,
    sun: <svg {...p}><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>,
    book: <svg {...p}><path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" /></svg>,
    star: <svg {...p}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
    layers: <svg {...p}><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>,
    check: <svg {...p}><polyline points="20 6 9 17 4 12" /></svg>,
    chevron: <svg {...p} strokeWidth={2.5}><polyline points="9 18 15 12 9 6" /></svg>,
    "arrow-left": <svg {...p}><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>,
    info: <svg {...p}><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>,
  };
  return m[name] || null;
}

function FadeIn({ children, delay = 0 }) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setV(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(10px)", transition: "all .4s cubic-bezier(.22,1,.36,1)" }}>
      {children}
    </div>
  );
}

function ProgressBar({ step, total }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
      <div style={{ flex: 1, height: 4, borderRadius: 2, background: BORDER, overflow: "hidden" }}>
        <div style={{ width: `${(step / total) * 100}%`, height: "100%", borderRadius: 2, background: G, transition: "width .4s ease" }} />
      </div>
      <span style={{ fontSize: 13, color: MUTED, fontWeight: 500 }}>{step} of {total}</span>
    </div>
  );
}

function SelCard({ option, onClick, delay = 0, hasIcon = true }) {
  return (
    <FadeIn delay={delay}>
      <button
        onClick={onClick}
        style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", borderRadius: 14, border: `1.5px solid ${BORDER}`, background: WHITE, cursor: "pointer", textAlign: "left", fontFamily: "'DM Sans',sans-serif", transition: "all .15s" }}
        onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C8C4BC"; e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.04)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.borderColor = BORDER; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = ""; }}
      >
        {hasIcon && option.iconBg && (
          <div style={{ width: 44, height: 44, borderRadius: 12, background: option.iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon name={option.icon} size={20} color={option.iconColor} />
          </div>
        )}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: hasIcon ? 15 : 14, fontWeight: hasIcon ? 700 : 600, color: DARK }}>{option.label}</div>
          {option.hint && <div style={{ fontSize: 13, color: MUTED, marginTop: 2, lineHeight: 1.4 }}>{option.hint}</div>}
        </div>
        <div style={{ flexShrink: 0 }}><Icon name="chevron" size={18} color="#C8C4BC" /></div>
      </button>
    </FadeIn>
  );
}

function RunTheNumbers({ calc }) {
  const [v, setV] = useState(calc.defaultVal);
  const pct = ((v - calc.min) / (calc.max - calc.min)) * 100;
  const r = calc.fn(v);
  const isY = calc.outputLabel.includes("Years");

  return (
    <div style={{ background: WHITE, border: `1px solid ${BORDER}`, borderRadius: 14, overflow: "hidden", marginBottom: 18 }}>
      <div style={{ padding: "14px 18px 4px" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 6 }}>Run the numbers</div>
        <div style={{ fontSize: 12, color: MUTED, lineHeight: 1.5, marginBottom: 16 }}>{calc.desc}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 18 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: DARK }}>{calc.label}</span>
          <span style={{ fontSize: 20, fontWeight: 800, color: DARK }}>{fmt(v)}</span>
        </div>
        <input
          type="range" min={calc.min} max={calc.max} step={calc.step} value={v}
          onChange={(e) => setV(+e.target.value)}
          style={{ width: "100%", appearance: "none", height: 6, borderRadius: 3, outline: "none", cursor: "pointer", background: `linear-gradient(to right,${G} ${pct}%,${BORDER} ${pct}%)` }}
        />
        <style>{`input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:${G};border:3px solid #fff;box-shadow:0 2px 6px rgba(0,166,126,.3);cursor:pointer}`}</style>
        <div style={{ display: "flex", justifyContent: "space-between", margin: "8px 0 20px" }}>
          <span style={{ fontSize: 11, color: MUTED, fontWeight: 600 }}>{fmt(calc.min)}</span>
          <span style={{ fontSize: 11, color: MUTED, fontWeight: 600 }}>{fmt(calc.max)}</span>
        </div>
      </div>
      <div style={{ padding: "0 18px 18px" }}>
        <div style={{ background: CREAM, borderRadius: 12, padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 12, color: MUTED, fontWeight: 500, maxWidth: "60%", lineHeight: 1.4 }}>{calc.outputLabel}</span>
          <span style={{ fontSize: 24, fontWeight: 800, color: DARK }}>{isY ? r : fmt(r) + "/mo"}</span>
        </div>
      </div>
    </div>
  );
}

function CompTable({ goal }) {
  const Chk = () => (
    <div style={{ width: 22, height: 22, borderRadius: "50%", background: `${G}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={G} strokeWidth="3.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>
    </div>
  );
  const Dsh = () => <span style={{ color: "#D1D5DB", fontSize: 13 }}>—</span>;

  return (
    <div style={{ background: WHITE, border: `1px solid ${BORDER}`, borderRadius: 14, overflow: "hidden", marginBottom: 18 }}>
      <div style={{ padding: "14px 18px 10px" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: ".05em" }}>How it compares</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", padding: "8px 18px 10px", borderBottom: `1px solid ${BORDER}`, gap: 0 }}>
        <div></div>
        {goal.compLabels.map((l, i) => (
          <div key={i} style={{ fontSize: 11, fontWeight: 700, color: DARK, textAlign: "center" }}>{l}</div>
        ))}
      </div>
      {goal.comparison.map((row, i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", padding: "12px 18px", borderBottom: i < goal.comparison.length - 1 ? `1px solid ${BORDER}40` : "none", alignItems: "center", gap: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: DARK }}>{row.feature}</div>
          <div style={{ display: "flex", justifyContent: "center" }}>{row.hei ? <Chk /> : <Dsh />}</div>
          <div style={{ display: "flex", justifyContent: "center" }}>{row.a1 ? <Chk /> : <Dsh />}</div>
          <div style={{ display: "flex", justifyContent: "center" }}>{row.a2 ? <Chk /> : <Dsh />}</div>
          <div style={{ display: "flex", justifyContent: "center" }}>{row.a3 ? <Chk /> : <Dsh />}</div>
        </div>
      ))}
    </div>
  );
}

function DetailPage({ goal, onBack }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const topRef = useRef(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div ref={topRef} style={{ marginTop: -32, paddingBottom: 0 }}>
      <div style={{ background: goal.heroBg, width: "100vw", position: "relative", left: "50%", transform: "translateX(-50%)", padding: "28px 20px 24px", marginBottom: 20, borderBottom: `1px solid ${goal.color}15`, boxSizing: "border-box" }}>
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, color: MUTED, marginBottom: 20, fontFamily: "'DM Sans',sans-serif", padding: 0 }}>
            <Icon name="arrow-left" size={16} color={MUTED} />Back
          </button>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: goal.iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
              <Icon name={goal.icon} size={16} color={goal.iconColor} />
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, color: goal.color, textTransform: "uppercase", letterSpacing: ".04em", marginTop: 9 }}>{goal.label}</div>
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: DARK, margin: "0 0 8px", lineHeight: 1.2 }}>{goal.heading}</h2>
          <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.6, margin: 0 }}>{goal.sub}</p>
        </div>
      </div>

      <div style={{ background: WHITE, border: `1px solid ${BORDER}`, borderRadius: 14, overflow: "hidden", marginBottom: 18 }}>
        <div style={{ padding: "14px 18px 6px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 8 }}>An HEI might be a fit for you</div>
        </div>
        <div style={{ padding: "0 18px 14px" }}>
          {goal.benefits.map((b, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "11px 0", borderTop: i > 0 ? `1px solid ${BORDER}40` : "none" }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: `${G}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={G} strokeWidth="3.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>
              </div>
              <span style={{ fontSize: 13, color: DARK, lineHeight: 1.5 }}><strong>{b.bold}.</strong> {b.rest}</span>
            </div>
          ))}
        </div>
      </div>

      <RunTheNumbers calc={goal.calc} />
      <CompTable goal={goal} />

      <div style={{ background: WHITE, border: `1px solid ${BORDER}`, borderRadius: 14, overflow: "hidden", marginBottom: 18 }}>
        <div style={{ padding: "14px 18px 6px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 8 }}>Homeowners like you</div>
        </div>
        <div style={{ display: "flex", padding: "0 14px 14px", gap: 8 }}>
          <div style={{ flex: 1, textAlign: "center", padding: "12px 8px", background: `${goal.color}08`, borderRadius: 12, border: `1px solid ${goal.color}12` }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: goal.color, lineHeight: 1 }}>{goal.heroStat.count}</div>
            <div style={{ fontSize: 11, color: MUTED, fontWeight: 500, lineHeight: 1.4, marginTop: 4 }}>{goal.heroStat.countLabel}</div>
          </div>
          <div style={{ flex: 1, textAlign: "center", padding: "12px 8px", background: `${goal.color}08`, borderRadius: 12, border: `1px solid ${goal.color}12` }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: goal.color, lineHeight: 1 }}>{goal.heroStat.figure}</div>
            <div style={{ fontSize: 11, color: MUTED, fontWeight: 500, lineHeight: 1.4, marginTop: 4 }}>{goal.heroStat.label}</div>
          </div>
        </div>
        <div style={{ padding: "4px 18px 16px" }}>
          <div style={{ fontSize: 16, color: DARK, lineHeight: 1.6 }}>
            <span style={{ color: goal.color, fontWeight: 700 }}>" </span>{goal.quote.text}<span style={{ color: goal.color, fontWeight: 700 }}> "</span>
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, marginTop: 8 }}>
            — <span style={{ color: goal.color }}>{goal.quote.author}</span><span style={{ color: MUTED }}>, {goal.quote.state}</span>
          </div>
        </div>
        <div style={{ margin: "12px 14px 16px", padding: "16px 16px", background: CREAM, borderRadius: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: MUTED, marginBottom: 8 }}>How home equity investments can help</div>
          <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.55, marginBottom: 14 }}>An HEI is flexible. Even if {goal.flexNote} is your primary goal, you can use your funds for much more</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {goal.tags.map((t, i) => (
              <span key={i} style={{ fontSize: 12, fontWeight: 500, color: DARK, background: "#FAFAF7", border: `1px solid ${BORDER}`, borderRadius: 8, padding: "6px 12px" }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: `linear-gradient(180deg, ${DARK} 0%, #0a2e24 50%, #0d3d30 100%)`, width: "100vw", position: "relative", left: "50%", transform: "translateX(-50%)", padding: "32px 20px 0", boxSizing: "border-box", minHeight: 300 }}>
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: `${G}bb`, letterSpacing: ".05em", textTransform: "uppercase", marginBottom: 8 }}>Free resource</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: WHITE, lineHeight: 1.3, marginBottom: 6 }}>Want a detailed pricing breakdown?</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", lineHeight: 1.6, marginBottom: 16 }}>
            We'll send you a personalized guide comparing HEI costs, settlement scenarios, and how it stacks up against other options
          </div>
          {!sent ? (
            <div style={{ display: "flex", gap: 8 }}>
              <input
                type="email" placeholder="your@email.com" value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ flex: 1, padding: "11px 14px", borderRadius: 10, border: "1.5px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.08)", color: WHITE, fontSize: 14, fontFamily: "'DM Sans',sans-serif", outline: "none" }}
                onFocus={(e) => (e.target.style.borderColor = G)}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.15)")}
              />
              <button
                onClick={() => email.includes("@") && setSent(true)}
                style={{ padding: "11px 20px", borderRadius: 10, border: "none", background: email.includes("@") ? G : "rgba(255,255,255,0.1)", color: email.includes("@") ? WHITE : "rgba(255,255,255,0.3)", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}
              >
                Send
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: G, fontWeight: 600, fontSize: 14 }}>
              <Icon name="check" size={18} color={G} />Guide sent to {email}
            </div>
          )}
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", lineHeight: 1.6, textAlign: "center", marginTop: 40, paddingBottom: 120 }}>
            This information is for general educational purposes and does not constitute financial advice. Consult a financial advisor for personalized guidance
          </div>
        </div>
      </div>

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100, background: WHITE, borderTop: `1px solid ${BORDER}`, padding: "24px 20px 16px", boxSizing: "border-box", boxShadow: "0 -4px 20px rgba(0,0,0,0.06)" }}>
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <button
            style={{ width: "100%", padding: "14px 20px", borderRadius: 12, border: "none", background: G, color: WHITE, fontSize: 15, fontWeight: 700, fontFamily: "'DM Sans',sans-serif", cursor: "pointer", boxShadow: `0 4px 16px ${G}30`, transition: "all .15s" }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}
          >
            Get an Estimate
          </button>
          <div style={{ fontSize: 11, color: "#9CA3AF", lineHeight: 1.6, textAlign: "center", marginTop: 24 }}>Pre-qualify in minutes · No commitment · No credit impact</div>
        </div>
      </div>
    </div>
  );
}

export default function GoalNavigator() {
  const [screen, setScreen] = useState("q1");
  const [q1, setQ1] = useState(null);
  const [sel, setSel] = useState(null);

  const hQ1 = (v) => {
    setQ1(v);
    if (v === "other") setScreen("browse");
    else setScreen("q2");
  };

  const hQ2 = (v) => {
    const opt = Q2_MAP[q1]?.find((o) => o.value === v);
    if (opt) { setSel(opt.maps); setScreen("detail"); }
  };

  const backToQ1 = () => { setSel(null); setQ1(null); setScreen("q1"); };

  return (
    <div style={{ fontFamily: "'DM Sans',sans-serif", background: BG, minHeight: "100vh", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      <div style={{ maxWidth: 520, margin: "0 auto", padding: "32px 20px 48px" }}>

        {screen === "q1" && (
          <div>
            <ProgressBar step={1} total={2} />
            <FadeIn delay={60}>
              <div style={{ fontSize: 11, fontWeight: 700, color: G, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 10 }}>Achieve your financial goals</div>
              <h1 style={{ fontSize: 24, fontWeight: 800, color: DARK, lineHeight: 1.25, margin: "0 0 8px" }}>What's most important to you right now?</h1>
              <p style={{ fontSize: 14, color: MUTED, margin: "0 0 24px", lineHeight: 1.5 }}>Tell us what's on your mind and we'll show you how homeowners in similar situations use their home equity</p>
            </FadeIn>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {Q1_OPTIONS.map((o, i) => (
                <SelCard key={o.value} option={o} onClick={() => hQ1(o.value)} delay={120 + i * 60} />
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginTop: 24, padding: "14px 16px", background: TAN, borderRadius: 12, border: `1px solid ${BORDER}` }}>
              <div style={{ flexShrink: 0, marginTop: 1 }}><Icon name="info" size={14} color={MUTED} /></div>
              <span style={{ fontSize: 12, color: MUTED, lineHeight: 1.55, fontWeight: 500 }}>{WHY_Q1}</span>
            </div>
          </div>
        )}

        {screen === "q2" && q1 && (
          <div>
            <ProgressBar step={2} total={2} />
            <FadeIn delay={60}>
              <div style={{ fontSize: 11, fontWeight: 700, color: G, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 10 }}>Let's get specific</div>
              <h1 style={{ fontSize: 24, fontWeight: 800, color: DARK, lineHeight: 1.25, margin: "0 0 8px" }}>Which of these sounds most like you?</h1>
              <p style={{ fontSize: 14, color: MUTED, margin: "0 0 24px", lineHeight: 1.5 }}>Pick the one that's closest to your goals</p>
            </FadeIn>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {Q2_MAP[q1].map((o, i) => (
                <SelCard key={o.value} option={o} onClick={() => hQ2(o.value)} delay={120 + i * 60} hasIcon={false} />
              ))}
            </div>
          </div>
        )}

        {screen === "browse" && (
          <div>
            <FadeIn delay={40}>
              <h1 style={{ fontSize: 24, fontWeight: 800, color: DARK, lineHeight: 1.25, margin: "0 0 6px" }}>These are just some of the ways homeowners have used their equity</h1>
              <p style={{ fontSize: 14, color: MUTED, margin: "0 0 24px", lineHeight: 1.5 }}>Whatever your goal, a home equity investment can help you get there. Explore any of the options below to learn more</p>
            </FadeIn>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {Object.entries(GOALS).map(([key, goal], i) => (
                <FadeIn key={key} delay={100 + i * 60}>
                  <button
                    onClick={() => { setSel(key); setScreen("detail"); }}
                    style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", borderRadius: 14, border: `1.5px solid ${BORDER}`, background: WHITE, cursor: "pointer", textAlign: "left", fontFamily: "'DM Sans',sans-serif", transition: "all .15s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C8C4BC"; e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.04)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = BORDER; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = ""; }}
                  >
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: goal.iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon name={goal.icon} size={20} color={goal.iconColor} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: DARK }}>{goal.label}</div>
                      <div style={{ fontSize: 13, color: MUTED, marginTop: 2, lineHeight: 1.4 }}>{goal.browseSub}</div>
                    </div>
                    <div style={{ flexShrink: 0 }}><Icon name="chevron" size={18} color="#C8C4BC" /></div>
                  </button>
                </FadeIn>
              ))}
            </div>
          </div>
        )}

        {screen === "detail" && sel && <DetailPage goal={GOALS[sel]} onBack={backToQ1} />}
      </div>
    </div>
  );
}
