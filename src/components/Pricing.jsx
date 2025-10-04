import { useState } from "react";

export default function Pricing() {
  const [cycle, setCycle] = useState("monthly"); // "monthly" | "yearly"
  const isYearly = cycle === "yearly";

  const priceMonthly = 12;
  const priceYearly = 115.2; // 20% off

  return (
    <section id="pricing" className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Choose the plan that fits your journey
          </h2>
          <p className="mt-3 text-gray-700">Start free, upgrade anytime.</p>

          {/* Toggle billing */}
          <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-white p-1 shadow">
            <button
              onClick={() => setCycle("monthly")}
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                !isYearly ? "bg-black text-white" : "text-gray-700"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setCycle("yearly")}
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                isYearly ? "bg-black text-white" : "text-gray-700"
              }`}
            >
              Yearly <span className="ml-1 text-emerald-600">-20%</span>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* Free */}
          <PlanCard
            title="Plan 1 :"
            name="Free"
            highlight={false}
            bulletTitle="What’s included ?"
            bullets={[
              "Access to selected free courses",
              "Track basic progress",
              "Community support",
            ]}
            cta={{ label: "Start for free", href: "#start", variant: "primary" }}
            note=""
          />

          {/* Pro (Most popular) */}
          <PlanCard
            title="Plan 2 :"
            name="Pro"
            highlight
            badge="Most popular"
            bulletTitle="What’s included ?"
            bullets={[
              "Unlimited courses",
              "Personalized AI recommendations",
              "Weekly report & reminders",
              "Certificates & LinkedIn sharing",
            ]}
            priceLine={
              isYearly
                ? `${priceYearly} $ / Year`
                : `${priceMonthly} $ / Month`
            }
            subPriceLine={
              isYearly
                ? "You’re saving 20% vs monthly."
                : "Or pay yearly and save 20%."
            }
            cta={{ label: "Upgrade to Pro", href: "#upgrade", variant: "danger" }}
            note=""
          />

          {/* Team */}
          <PlanCard
            title="Plan 3"
            name="Team"
            accent="text-sky-600"
            bulletTitle="What’s included ?"
            bullets={[
              "Everything in Pro",
              "Admin dashboard",
              "Dedicated support",
            ]}
            priceLine="Custom pricing"
            cta={{ label: "Contact us", href: "#contact", variant: "ghost" }}
            note=""
          />
        </div>

        <p className="mt-6 text-center text-sm text-gray-700">
          No credit card required. Cancel anytime.
        </p>
      </div>
    </section>
  );
}

function PlanCard({
  title,
  name,
  bullets,
  bulletTitle,
  priceLine,
  subPriceLine,
  cta,
  highlight = false,
  badge,
  accent = "text-emerald-600",
  note,
}) {
  return (
    <div
      className={`relative rounded-2xl bg-white p-6 shadow-md border ${
        highlight ? "border-fuchsia-300 ring-2 ring-fuchsia-300/40" : "border-gray-200"
      }`}
    >
      {/* Badge Most popular */}
      {badge && (
        <span className="absolute -top-3 right-4 rounded-full bg-fuchsia-600 px-3 py-1 text-xs font-bold text-white shadow">
          {badge}
        </span>
      )}

      <p className="text-sm text-gray-500">{title}</p>
      <h3 className={`text-2xl font-extrabold ${accent} mt-1`}>{name}</h3>

      {/* Bullets */}
      <p className="mt-5 text-sm font-semibold text-gray-700">{bulletTitle}</p>
      <ul className="mt-3 space-y-2 text-gray-600">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-2">
            <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-500" />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      {/* Price */}
      {priceLine && (
        <div className="mt-6">
          <p className="text-lg font-bold">{priceLine}</p>
          {subPriceLine && (
            <p className="text-xs text-gray-500 mt-1">{subPriceLine}</p>
          )}
        </div>
      )}

      {/* CTA */}
      <div className="mt-6">
        <a
          href={cta.href}
          className={
            cta.variant === "primary"
              ? "inline-block w-full text-center rounded-xl bg-emerald-500 text-black font-semibold px-5 py-3 shadow-[0_4px_0_rgba(0,0,0,0.25)] hover:translate-y-[-1px] active:translate-y-[1px] transition"
              : cta.variant === "danger"
              ? "inline-block w-full text-center rounded-xl bg-fuchsia-600 text-white font-semibold px-5 py-3 shadow hover:opacity-95 transition"
              : "inline-block w-full text-center rounded-xl border-2 border-gray-900 text-gray-900 font-semibold px-5 py-3 hover:bg-gray-900 hover:text-white transition"
          }
        >
          {cta.label}
        </a>
      </div>

      {note && <p className="mt-3 text-xs text-gray-500">{note}</p>}
    </div>
  );
}
