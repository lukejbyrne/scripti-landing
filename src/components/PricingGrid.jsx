import { Check, Star, Crown } from 'lucide-react'

/* Static pricing grid for the standalone landing build.
   The live site renders a richer interactive grid; this version keeps the
   section faithful in look and copy without any backend or account logic.
   Prices here are illustrative placeholders for the demo, not live Scripti pricing. */

const tiers = [
  {
    name: 'Free Preview',
    price: '$0',
    cadence: 'forever',
    icon: Star,
    highlight: false,
    blurb: 'Validate the workflow before you pay.',
    bestFor: 'Best for first scripts and quick checks',
    features: [
      'Free title and hook tools',
      'Signals trend preview',
      '10 trial credits, no card',
      'Voice profile setup',
    ],
    cta: 'Start free with 10 credits',
  },
  {
    name: 'Creator',
    price: '$29',
    cadence: 'per month',
    icon: Crown,
    highlight: true,
    blurb: 'The full research, script, and packaging pipeline.',
    bestFor: 'Best for weekly YouTube publishing',
    features: [
      'Unlimited Signals + research',
      'Voice-matched scripts',
      'Titles with predicted CTR',
      'Thumbnail concepts + descriptions',
      '7-day no-card trial',
    ],
    cta: 'Start 7-day no-card trial',
  },
  {
    name: 'Pro',
    price: '$79',
    cadence: 'per month',
    icon: Crown,
    highlight: false,
    blurb: 'For high-volume channels and small teams.',
    bestFor: 'Best for teams scaling production',
    features: [
      'Everything in Creator',
      'Higher monthly credits',
      'Bring your own API keys',
      'Priority generation',
      'ScriptiKit API + MCP access',
    ],
    cta: 'Scale with Pro',
  },
]

export default function PricingGrid({ onUpgrade = () => {} }) {
  return (
    <div className="grid sm:grid-cols-3 gap-5 max-w-5xl mx-auto">
      {tiers.map((t) => {
        const Icon = t.icon
        return (
          <div
            key={t.name}
            className="relative rounded-2xl p-6 flex flex-col"
            style={{
              background: 'var(--surface-solid)',
              border: t.highlight ? '1px solid rgba(232,93,74,0.35)' : '1px solid var(--border)',
              boxShadow: t.highlight
                ? '0 8px 40px rgba(232,93,74,0.12)'
                : '0 2px 12px rgba(0,0,0,0.04)',
            }}
          >
            {t.highlight && (
              <span
                className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white"
                style={{ background: 'linear-gradient(135deg, #e85d4a, #f4a261)' }}
              >
                Most popular
              </span>
            )}
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--pri-soft)' }}
              >
                <Icon size={16} style={{ color: 'var(--pri)' }} />
              </div>
              <span className="text-sm font-semibold text-[var(--text)]">{t.name}</span>
            </div>

            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-3xl text-[var(--text)]" style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}>
                {t.price}
              </span>
              <span className="text-xs text-[var(--text3)]">/ {t.cadence}</span>
            </div>
            <p className="text-xs text-[var(--text2)] leading-relaxed mb-5">{t.blurb}</p>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--pri)] mb-4" style={{ fontFamily: 'var(--font-mono)' }}>
              {t.bestFor}
            </p>

            <ul className="space-y-2.5 mb-6 flex-1">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check size={14} className="shrink-0 mt-0.5" style={{ color: 'var(--pri)' }} />
                  <span className="text-xs text-[var(--text2)] leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={onUpgrade}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-none transition-all duration-300 hover:shadow-lg"
              style={
                t.highlight
                  ? { background: 'linear-gradient(135deg, #e85d4a, #f4a261)', color: '#fff' }
                  : { background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border)' }
              }
            >
              {t.cta}
            </button>
          </div>
        )
      })}
    </div>
  )
}
