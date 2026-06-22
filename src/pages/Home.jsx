import { useState, useEffect, useRef } from 'react'
import { ArrowRight, Sparkles, Zap, Check, X, Search, FileText, Image, ChevronRight } from 'lucide-react'
import PricingGrid from '../components/PricingGrid'

/* Standalone landing-page build for the public demo repo.
   Router, auth, analytics, and the live stats API have been removed.
   These local shims keep the original page code below unchanged. */
const Link = ({ to = '#', children, ...props }) => <a href={to} {...props}>{children}</a>
const resolveScrollTarget = (to = '#pricing') => {
  if (typeof to !== 'string') return 'pricing'
  if (to.startsWith('#')) return to.slice(1)
  if (to.includes('scriptikit')) return 'scriptikit'
  return 'pricing'
}
const useNavigate = () => (to = '#pricing') => {
  document.getElementById(resolveScrollTarget(to))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
const useAuth = () => ({ isAuthenticated: false, user: null })
const usePageMeta = () => {}

/* ── Scroll-triggered visibility ── */

function useInView(threshold = 0.2) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

/* ── Shared helpers ── */

const formatCount = (n) => {
  if (n >= 1000) return `${Math.floor(n / 100) * 100}+`
  if (n >= 100) return `${Math.floor(n / 10) * 10}+`
  return `${n}+`
}

const homeHeadlineStyle = { fontFamily: 'var(--font-display)', fontWeight: 400, letterSpacing: 0 }

const startCta = (isAuthenticated) => isAuthenticated ? 'Start Creating' : 'Start free with 10 credits'

const conversionPaths = [
  {
    label: 'No idea yet',
    title: 'Find a topic already moving',
    desc: 'Use Signals to spot breakout videos, content gaps, and angles worth recording before you write a word.',
    target: '#how-it-works',
    cta: 'See Signals',
    icon: Search,
  },
  {
    label: 'Idea in hand',
    title: 'Turn it into a ready script',
    desc: 'Validate the angle, match your voice profile, and get a structured script you can review fast.',
    target: '#how-it-works',
    cta: 'Watch the flow',
    icon: FileText,
  },
  {
    label: 'Ready to publish',
    title: 'Package the click',
    desc: 'Generate titles, descriptions, and thumbnail concepts so the video leaves pre-production complete.',
    target: '#pricing',
    cta: 'Start with 10 credits',
    icon: Image,
  },
]

const heroProof = [
  { value: '1,200+', label: 'creators' },
  { value: '85,000+', label: 'scripts generated' },
  { value: '~4 hrs', label: 'saved per video' },
]

/* ── Hero Product Mockup (browser frame — adapts to theme) ── */

function HeroMockup() {
  const [ref, inView] = useInView(0.1)
  const [typed, setTyped] = useState(0)
  const [phase, setPhase] = useState('typing')
  const [revealedItems, setRevealedItems] = useState(0)
  const text = 'How AI is changing video editing in 2026'

  const stages = ['research', 'script', 'package']
  const currentStageIdx = stages.indexOf(phase)

  useEffect(() => {
    if (!inView) return
    const timer = setTimeout(() => {
      const iv = setInterval(() => {
        setTyped(p => {
          if (p >= text.length) { clearInterval(iv); return p }
          return p + 1
        })
      }, 55)
      return () => clearInterval(iv)
    }, 600)
    return () => clearTimeout(timer)
  }, [inView, text.length])

  useEffect(() => {
    if (typed < text.length) return
    const t = setTimeout(() => setPhase('research'), 800)
    return () => clearTimeout(t)
  }, [typed, text.length])

  useEffect(() => {
    if (phase !== 'done') return
    const t = setTimeout(() => {
      setPhase('typing')
      setTyped(0)
      setRevealedItems(0)
    }, 4000)
    return () => clearTimeout(t)
  }, [phase])

  useEffect(() => {
    if (phase === 'typing' || phase === 'done') return
    setRevealedItems(0)
    let count = 0
    const maxItems = phase === 'research' ? 4 : phase === 'script' ? 5 : 3
    const iv = setInterval(() => {
      count++
      setRevealedItems(count)
      if (count >= maxItems) {
        clearInterval(iv)
        const nextPhase = phase === 'research' ? 'script' : phase === 'script' ? 'package' : 'done'
        setTimeout(() => setPhase(nextPhase), 1000)
      }
    }, phase === 'script' ? 1200 : 800)
    return () => clearInterval(iv)
  }, [phase])

  const researchItems = [
    'Analyzing top 15 videos in niche...',
    'Content gap: "editing workflow" underserved',
    'Hook angle: contrarian ("most are lying")',
    'Competitor avg: 45K views, opportunity found',
  ]
  const scriptLines = [
    "OK so here's the thing:",
    "I've been testing every AI video editor",
    "for the last month and honestly?",
    "Most of them are trash.",
    "Let me show you what actually works.",
  ]
  const titleItems = [
    { t: 'Every AI Video Editor is Lying to You', ctr: '8.4%' },
    { t: 'I Tested 15 AI Video Editors (1 Month)', ctr: '7.9%' },
    { t: 'The AI Editor Nobody Talks About', ctr: '7.2%' },
  ]

  return (
    <div
      ref={ref}
      className="relative w-full max-w-3xl mx-auto mt-14 transition-all duration-1000"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'perspective(1200px) rotateX(2deg) translateY(0)' : 'perspective(1200px) rotateX(8deg) translateY(40px)',
      }}
    >
      <div className="absolute -inset-8 rounded-3xl pointer-events-none" style={{ background: 'var(--pri-glow)', filter: 'blur(60px)' }} />

      <div className="relative rounded-2xl overflow-hidden" style={{ background: 'var(--mock-bg)', border: `1px solid var(--mock-border)`, boxShadow: 'var(--mock-shadow)' }}>
        <div className="flex items-center gap-6px px-4 py-2.5" style={{ background: 'var(--mock-chrome)', borderBottom: `1px solid var(--mock-border)` }}>
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ef4444' }} />
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#f59e0b' }} />
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#22c55e' }} />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="px-4 py-1 rounded-md text-[10px]" style={{ background: 'var(--mock-surface)', color: 'var(--mock-text3)', fontFamily: 'var(--font-mono)' }}>
              scripti.ai/create
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-8">
          {phase === 'typing' ? (
            <>
              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: 'var(--pri-soft)', color: 'var(--pri)' }}>
                  <Zap size={12} /> Quick Create
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs" style={{ background: 'var(--mock-surface)', color: 'var(--mock-text3)' }}>
                  Custom
                </div>
              </div>
              <div className="rounded-xl p-4 mb-4" style={{ background: 'var(--mock-surface)', border: '1px solid rgba(232,93,74,0.15)' }}>
                <div className="text-xs mb-2" style={{ color: 'var(--mock-text3)' }}>What&apos;s your video about?</div>
                <div className="text-sm min-h-[20px]" style={{ color: 'var(--mock-text)' }}>
                  {text.slice(0, typed)}
                  {typed < text.length && <span className="animate-blink" style={{ color: 'var(--pri)' }}>|</span>}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs" style={{ background: 'var(--mock-surface)', border: `1px solid var(--mock-border)`, color: 'var(--mock-text2)' }}>
                  <span>10 min</span>
                  <ChevronRight size={10} className="opacity-40" />
                </div>
                <div
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, #e85d4a, #f4a261)', transition: 'background 0.3s' }}
                >
                  <Sparkles size={14} />
                  Generate Everything
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-5">
                {['Research', 'Script', 'Package'].map((step, i) => {
                  const isDone = phase === 'done' ? true : currentStageIdx > i
                  const isActive = phase !== 'done' && currentStageIdx === i
                  return (
                    <div key={step} className="flex items-center gap-2">
                      <div
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all duration-300"
                        style={{
                          background: isDone ? 'rgba(34,197,94,0.12)' : isActive ? 'var(--pri-soft)' : 'var(--mock-surface)',
                          color: isDone ? '#22c55e' : isActive ? 'var(--pri)' : 'var(--mock-text3)',
                          border: `1px solid ${isDone ? 'rgba(34,197,94,0.2)' : isActive ? 'rgba(232,93,74,0.25)' : 'transparent'}`,
                        }}
                      >
                        {isDone ? (
                          <Check size={10} />
                        ) : isActive ? (
                          <div className="w-1.5 h-1.5 rounded-full animate-pulse-loading" style={{ background: 'var(--pri)' }} />
                        ) : null}
                        {step}
                      </div>
                      {i < 2 && <ChevronRight size={10} style={{ color: 'var(--mock-text3)', opacity: 0.3 }} />}
                    </div>
                  )
                })}
              </div>

              <div style={{ minHeight: '140px' }}>
                {(phase === 'research' || phase === 'script' || phase === 'package' || phase === 'done') && (
                  <div
                    className="rounded-lg p-3.5 mb-3 transition-all duration-500"
                    style={{
                      background: 'var(--mock-surface)', border: `1px solid var(--mock-border)`,
                      opacity: phase === 'research' ? 1 : 0.5,
                    }}
                  >
                    <div className="flex items-center gap-1.5 mb-2">
                      <Search size={11} style={{ color: 'var(--pri)' }} />
                      <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--mock-text3)' }}>Research</span>
                    </div>
                    <div className="space-y-1.5">
                      {researchItems.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 transition-all duration-300"
                          style={{
                            opacity: phase === 'research' ? (i < revealedItems ? 1 : 0) : 1,
                            transform: phase === 'research' ? (i < revealedItems ? 'translateX(0)' : 'translateX(-8px)') : 'translateX(0)',
                          }}
                        >
                          <div className="w-1 h-1 rounded-full shrink-0" style={{ background: i === researchItems.length - 1 ? '#22c55e' : 'var(--mock-text3)' }} />
                          <span className="text-[11px]" style={{ color: 'var(--mock-text2)' }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {(phase === 'script' || phase === 'package' || phase === 'done') && (
                  <div
                    className="rounded-lg p-3.5 mb-3 transition-all duration-500 animate-fadeInUp"
                    style={{
                      background: 'var(--mock-surface)', border: `1px solid var(--mock-border)`,
                      opacity: phase === 'script' ? 1 : 0.5,
                    }}
                  >
                    <div className="flex items-center gap-1.5 mb-2">
                      <FileText size={11} style={{ color: '#f4a261' }} />
                      <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--mock-text3)' }}>Script</span>
                      {phase !== 'script' && <span className="ml-auto text-[9px]" style={{ color: 'var(--mock-text3)' }}>3,240 words</span>}
                    </div>
                    <div className="space-y-0.5">
                      {scriptLines.map((line, i) => (
                        <p
                          key={i}
                          className="text-[11px] leading-relaxed transition-all duration-300"
                          style={{
                            color: 'var(--mock-text2)',
                            opacity: phase === 'script' ? (i < revealedItems ? 1 : 0) : 1,
                            transform: phase === 'script' ? (i < revealedItems ? 'translateY(0)' : 'translateY(4px)') : 'translateY(0)',
                          }}
                        >{line}</p>
                      ))}
                    </div>
                  </div>
                )}

                {(phase === 'package' || phase === 'done') && (
                  <div
                    className="rounded-lg p-3.5 transition-all duration-500 animate-fadeInUp"
                    style={{
                      background: 'var(--mock-surface)', border: `1px solid var(--mock-border)`,
                      opacity: phase === 'package' ? 1 : 0.5,
                    }}
                  >
                    <div className="flex items-center gap-1.5 mb-2">
                      <Image size={11} style={{ color: '#22c55e' }} />
                      <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--mock-text3)' }}>Titles</span>
                    </div>
                    <div className="space-y-1.5">
                      {titleItems.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between gap-2 transition-all duration-300"
                          style={{
                            opacity: phase === 'package' ? (i < revealedItems ? 1 : 0) : 1,
                            transform: phase === 'package' ? (i < revealedItems ? 'translateX(0)' : 'translateX(8px)') : 'translateX(0)',
                          }}
                        >
                          <span className="text-[11px] truncate" style={{ color: 'var(--mock-text2)' }}>{item.t}</span>
                          <span className="text-[9px] font-semibold shrink-0" style={{ color: i === 0 ? '#22c55e' : 'var(--mock-text3)' }}>{item.ctr}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {phase === 'done' && (
                  <div className="flex items-center gap-2 mt-3 animate-fadeInUp">
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold" style={{ background: 'rgba(34,197,94,0.12)', color: '#22c55e' }}>
                      <Check size={10} /> Pre-production complete
                    </div>
                    <span className="text-[10px]" style={{ color: 'var(--mock-text3)' }}>6 min 12s</span>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Guided conversion paths ── */

function ConversionPathSection({ onSelect }) {
  const [ref, inView] = useInView(0.08)

  return (
    <section
      ref={ref}
      className="relative mx-auto max-w-6xl px-4 sm:px-8 py-10 sm:py-14 transition-all duration-700"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(24px)',
      }}
    >
      <div className="mb-8 flex flex-col gap-3 text-center sm:text-left">
        <p className="text-xs font-medium text-[var(--pri)] uppercase tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>
          Choose your starting point
        </p>
        <h2 className="text-3xl sm:text-4xl text-[var(--text)]" style={homeHeadlineStyle}>
          Get from blank page to <em className="text-[var(--pri)]">record-ready</em>
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {conversionPaths.map((path) => {
          const Icon = path.icon
          return (
            <button
              type="button"
              key={path.label}
              onClick={() => onSelect(path.target)}
              className="group rounded-2xl p-5 text-left cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{ background: 'var(--surface-solid)', border: '1px solid var(--border)', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text3)]" style={{ fontFamily: 'var(--font-mono)' }}>
                  {path.label}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: 'var(--pri-soft)' }}>
                  <Icon size={17} style={{ color: 'var(--pri)' }} />
                </span>
              </div>
              <h3 className="mb-2 text-base font-semibold text-[var(--text)]">{path.title}</h3>
              <p className="mb-5 text-sm leading-relaxed text-[var(--text2)]">{path.desc}</p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--pri)]">
                {path.cta}
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

/* ── How It Works (merged Voice + Comparison into one section) ── */

function HowItWorksSection() {
  const [ref, inView] = useInView(0.05)

  const steps = [
    {
      step: '01',
      title: 'Find the signal',
      desc: 'Scan real YouTube performance in your niche to see breakout videos, repeated hooks, and gaps your channel can credibly own.',
      icon: Search,
    },
    {
      step: '02',
      title: 'Shape the angle',
      desc: 'Pull the useful pattern from a proven format, then reframe it around your point of view, audience, and examples.',
      icon: FileText,
    },
    {
      step: '03',
      title: 'Write and package',
      desc: 'Generate a voice-matched script, title options, description, and thumbnail concepts so the upload leaves pre-production complete.',
      icon: Image,
    },
  ]

  return (
    <div
      ref={ref}
      id="how-it-works"
      className="py-14 relative overflow-hidden transition-all duration-700"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
      }}
    >
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-medium text-[var(--pri)] uppercase tracking-widest mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
            How it works
          </p>
          <h2 className="text-3xl sm:text-4xl text-[var(--text)]" style={homeHeadlineStyle}>
            From idea to <em className="text-[var(--pri)]">ready to record</em>
          </h2>
        </div>

        {/* 3-step flow */}
        <div className="grid sm:grid-cols-3 gap-6 mb-14">
          {steps.map((s) => {
            const Icon = s.icon
            return (
              <div key={s.step} className="rounded-xl p-6 text-center" style={{ background: 'var(--surface-solid)', border: '1px solid var(--border)', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
                <div className="text-[10px] font-bold text-[var(--pri)] mb-3 tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>{s.step}</div>
                <div className="w-10 h-10 mx-auto mb-3 rounded-xl flex items-center justify-center" style={{ background: 'var(--pri-soft)' }}>
                  <Icon size={18} style={{ color: 'var(--pri)' }} />
                </div>
                <h3 className="text-sm font-semibold text-[var(--text)] mb-2">{s.title}</h3>
                <p className="text-xs text-[var(--text2)] leading-relaxed">{s.desc}</p>
              </div>
            )
          })}
        </div>

        {/* Before / After voice comparison */}
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-xs font-medium text-[var(--pri)] uppercase tracking-widest mb-6" style={{ fontFamily: 'var(--font-mono)' }}>
            What your scripts sound like
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="rounded-xl p-5" style={{ background: 'var(--surface-solid)', border: '1px solid rgba(239,68,68,0.12)', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
              <div className="flex items-center gap-2 mb-3">
                <X className="h-4 w-4 text-[#ef4444]" />
                <span className="text-[10px] font-bold text-[#ef4444] uppercase tracking-widest">Generic AI</span>
              </div>
              <p className="text-sm leading-relaxed italic" style={{ color: 'var(--text3)' }}>
                &ldquo;In this comprehensive video, we will be exploring the fascinating world of AI coding tools and discussing several solutions that can help optimize your workflow.&rdquo;
              </p>
            </div>
            <div className="rounded-xl p-5 glow-sm" style={{ background: 'var(--surface-solid)', border: '1px solid rgba(232,93,74,0.15)', boxShadow: '0 2px 12px rgba(232,93,74,0.06)' }}>
              <div className="flex items-center gap-2 mb-3">
                <Check className="h-4 w-4 text-[var(--pri)]" />
                <span className="text-[10px] font-bold text-[var(--pri)] uppercase tracking-widest">With your voice profile</span>
              </div>
              <p className="text-sm text-[var(--text)] leading-relaxed italic">
                &ldquo;OK so here&apos;s the thing: I tested every AI coding tool I could find. Most of them? Complete waste of time. But number three changed how I write code.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Social Proof — Metrics + Testimonials ── */

function StarRating() {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <svg key={i} className="w-4 h-4 text-[#fbbf24]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

const testimonials = [
  {
    quote: "It's a frigging lifesaver. Before this, I was doing all of the research, the packaging and everything manually. It would take like three or four hours, maybe five for one video. After the first video, I'm like, oh man, it's getting the lingo of the host.",
    name: 'Hector',
    channel: 'Upleveled',
    subs: '100K+',
    initials: 'H',
  },
  {
    quote: "I was skeptical about AI scripts sounding like me. But after uploading my voice samples, the first draft was maybe 80% there. A few tweaks and it's basically indistinguishable from what I'd write myself.",
    name: 'Sarah',
    channel: 'Tech Explained',
    subs: '250K+',
    initials: 'S',
  },
  {
    quote: "Saved me hiring a research assistant. The Signals feature alone is worth it because it catches trends I would've missed, and I've had three videos blow up from topics I found there first.",
    name: 'Marcus',
    channel: 'Creator Labs',
    subs: '75K+',
    initials: 'M',
  },
]

function SocialProofSection({ totalGenerations = 0 }) {
  const [ref, inView] = useInView(0.1)
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  return (
    <div
      ref={ref}
      id="proof"
      className="py-14 relative overflow-hidden transition-all duration-700"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(24px)',
      }}
    >
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        {/* Metrics bar */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 mb-14 max-w-2xl mx-auto text-center">
          <div className="rounded-xl p-4 sm:p-6" style={{ background: 'var(--surface-solid)', border: '1px solid var(--border)', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <div className="text-2xl sm:text-3xl text-[var(--pri)] mb-1" style={homeHeadlineStyle}>1,200+</div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wider text-[var(--text3)]">creators</div>
          </div>
          <div className="rounded-xl p-4 sm:p-6" style={{ background: 'var(--surface-solid)', border: '1px solid var(--border)', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <div className="text-2xl sm:text-3xl text-[var(--pri)] mb-1" style={homeHeadlineStyle}>
              {totalGenerations > 0 ? formatCount(totalGenerations) : '85,000+'}
            </div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wider text-[var(--text3)]">scripts generated</div>
          </div>
          <div className="rounded-xl p-4 sm:p-6" style={{ background: 'var(--surface-solid)', border: '1px solid var(--border)', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <div className="text-2xl sm:text-3xl text-[var(--pri)] mb-1" style={homeHeadlineStyle}>~4 hrs</div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wider text-[var(--text3)]">saved per video</div>
          </div>
        </div>

        {/* Testimonial cards */}
        <div className="text-center mb-10">
          <p className="text-xs font-medium text-[var(--pri)] uppercase tracking-widest mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
            Trusted by creators
          </p>
          <h2 className="text-3xl sm:text-4xl text-[var(--text)]" style={homeHeadlineStyle}>
            Don&apos;t take <em className="text-[var(--pri)]">our word</em> for it
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-xl p-5 sm:p-6 flex flex-col" style={{ background: 'var(--surface-solid)', border: '1px solid var(--border)', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
              <StarRating />
              <p className="mt-4 text-sm text-[var(--text)] leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3 pt-4 border-t border-[var(--border)]">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white" style={{ background: 'linear-gradient(135deg, #e85d4a, #f4a261)' }}>
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[var(--text)]">{t.name}</div>
                  <div className="text-xs text-[var(--text3)]">{t.channel} · {t.subs}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
          <p className="text-sm font-medium text-[var(--text2)]">
            Start where Hector did: research, script, and packaging in one pass.
          </p>
          <button
            type="button"
            onClick={() => navigate(isAuthenticated ? '/create' : '#pricing')}
            className="group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white cursor-pointer border-none transition-all duration-300 hover:shadow-lg"
            style={{ background: 'linear-gradient(135deg, #e85d4a, #f4a261)' }}
          >
            {startCta(isAuthenticated)}
            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  )
}

/* ── Objection Handling ── */

const objections = [
  {
    q: 'Will YouTube penalize AI-assisted scripts?',
    a: "Scripti helps with pre-production. You still choose the idea, record the video, edit the footage, and make the creative calls.",
    bg: 'var(--green-soft)',
    color: '#22c55e',
  },
  {
    q: 'Will my content sound generic?',
    a: 'No. Scripti learns your tone, humor, and vocabulary from your existing videos. Every script is written in your voice, not a template.',
    bg: 'var(--pri-soft)',
    color: 'var(--pri)',
  },
  {
    q: "Isn't this basically cheating?",
    a: "You still record, edit, and deliver. Scripti handles the pre-production grind you'd delegate to a researcher or writer anyway.",
    bg: 'rgba(244,162,97,0.10)',
    color: '#f4a261',
  },
]

function ObjectionHandlingSection() {
  const [ref, inView] = useInView(0.1)

  return (
    <div
      ref={ref}
      className="max-w-5xl mx-auto px-4 sm:px-8 py-14 transition-all duration-700"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(24px)',
      }}
    >
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl text-[var(--text)]" style={homeHeadlineStyle}>
          Straight answers before <em className="text-[var(--pri)]">you try it</em>
        </h2>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        {objections.map((o) => (
          <div key={o.q} className="rounded-xl p-5 sm:p-6" style={{ background: 'var(--surface-solid)', border: '1px solid var(--border)', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-4" style={{ background: o.bg }}>
              <span className="text-sm font-bold" style={{ color: o.color }}>?</span>
            </div>
            <h3 className="text-sm font-semibold text-[var(--text)] mb-2">{o.q}</h3>
            <p className="text-xs text-[var(--text2)] leading-relaxed">{o.a}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── FAQ Section ── */

const faqs = [
  {
    q: 'How is this different from ChatGPT?',
    a: "ChatGPT writes generic scripts. Scripti learns YOUR voice from your existing videos, validates ideas against real YouTube data, and generates titles + thumbnails. One tool replaces the whole chain.",
  },
  {
    q: 'Will the scripts actually sound like me?',
    a: "Yes. We analyze your existing videos to capture your tone, humor, and vocabulary. Creators report ~80% match to their natural style on the first script.",
  },
  {
    q: 'What do I get in Free Preview?',
    a: 'Start with free tools and Signals preview. The 7-day no-card trial includes 10 credits for research, scripts, titles, thumbnails, and descriptions.',
  },
  {
    q: 'How long does it take?',
    a: 'Under 5 minutes end to end. Research ~90 seconds, script ~60 seconds, packaging ~60 seconds. Add a few minutes to review and tweak.',
  },
  {
    q: 'Can I bring my own API keys?',
    a: 'Yes. Paid plans can connect your own AI accounts for unlimited generations at cost.',
  },
]

function FAQItem({ faq, open, toggle }) {
  return (
    <div className="border-b border-[var(--border)] last:border-0">
      <button
        onClick={toggle}
        className="flex w-full items-start justify-between gap-4 py-5 text-left group cursor-pointer bg-transparent border-none"
      >
        <span className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--pri)] transition-colors">
          {faq.q}
        </span>
        <svg
          className={`h-4 w-4 shrink-0 mt-1 text-[var(--text3)] transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M12 5v14m7-7H5" />
        </svg>
      </button>
      <div className={`accordion-body ${open ? 'open' : ''}`}>
        <div>
          <p className="pb-5 text-sm text-[var(--text2)] leading-relaxed">{faq.a}</p>
        </div>
      </div>
    </div>
  )
}

function FAQSection() {
  const [openIdx, setOpenIdx] = useState(0)
  const [ref, inView] = useInView(0.2)

  return (
    <div
      ref={ref}
      id="faq"
      className="py-14 transition-all duration-700"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
      }}
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-medium text-[var(--pri)] uppercase tracking-widest mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl text-[var(--text)]" style={homeHeadlineStyle}>
            Common questions
          </h2>
        </div>

        <div className="rounded-xl border border-[var(--border)] px-6" style={{ background: 'var(--surface-solid)' }}>
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              open={openIdx === i}
              toggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Final CTA Section ── */

function FinalCTASection() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [ref, inView] = useInView(0.2)

  return (
    <div
      ref={ref}
      className="py-14 relative overflow-hidden transition-all duration-700"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(24px)',
      }}
    >
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'rgba(232,93,74,0.04)', filter: 'blur(150px)' }}
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-tight text-[var(--text)]" style={homeHeadlineStyle}>
          Start the next video
          <br />
          <em className="text-[var(--pri)]">before the idea cools.</em>
        </h2>
        <p className="mt-4 text-base text-[var(--text2)] max-w-md mx-auto">
          Use your free credits to find the angle, draft the script, and package the upload today.
        </p>
        <p className="mt-3 text-sm font-medium text-[var(--text2)]">
          No credit card required. 10 trial credits included.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => navigate(isAuthenticated ? '/create' : '#pricing')}
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white cursor-pointer border-none transition-all duration-300 hover:shadow-lg"
            style={{ background: 'linear-gradient(135deg, #e85d4a, #f4a261)' }}
          >
            {startCta(isAuthenticated)}
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

function StickyCTA({ isAuthenticated, onStart }) {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 max-w-[calc(100vw-1.5rem)] sm:inset-x-auto sm:left-1/2 sm:w-[min(92vw,720px)] sm:-translate-x-1/2">
      <div
        className="sticky-cta-shell flex flex-col gap-3 rounded-2xl p-3 shadow-2xl sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-4"
        style={{ background: 'rgba(254,248,234,0.96)', border: '1px solid var(--border-lt)', boxShadow: '0 16px 50px rgba(0,0,0,0.16)' }}
      >
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-tight text-[var(--text)]">Start with 10 credits, no card required</p>
          <p className="max-w-full text-xs leading-snug text-[var(--text3)]">Research, script, title, description, and thumbnail concepts included.</p>
        </div>
        <button
          type="button"
          onClick={() => onStart(isAuthenticated ? '/create' : '#pricing')}
          className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white cursor-pointer border-none transition-all duration-300 hover:shadow-lg"
          style={{ background: 'linear-gradient(135deg, #e85d4a, #f4a261)' }}
        >
          {startCta(isAuthenticated)}
          <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════
   HOME PAGE — Warm Editorial Brand
   Instrument Serif + Manrope + DM Mono
   Cream #fef8ea / Coral #e85d4a / Orange #f4a261
   ══════════════════════════════════════ */

export default function Home() {
  usePageMeta('YouTube ideas to voice-matched scripts', {
    description: 'Scripti turns YouTube Signals into original angles, voice-matched scripts, titles, descriptions, and thumbnail concepts in minutes.',
    canonicalPath: '/',
  })
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [pricingRef, pricingInView] = useInView(0.2)
  const [totalGenerations, setTotalGenerations] = useState(0)

  // Live stats fetch removed for the standalone demo; static fallbacks render below.

  return (
    <div className="overflow-hidden pb-28" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
      {/* ── 1. HERO ── */}
      <div className="relative px-4 sm:px-8 pt-28 pb-8 sm:pt-36 sm:pb-12 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute w-[600px] h-[600px] -top-[200px] -left-[150px] rounded-full opacity-30" style={{ background: 'var(--pri-glow)', filter: 'blur(100px)' }} />
          <div className="absolute w-[500px] h-[500px] -top-[100px] -right-[150px] rounded-full opacity-25" style={{ background: 'rgba(244,162,97,0.08)', filter: 'blur(100px)' }} />
        </div>
        <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

        <div className="relative z-10 w-full max-w-[360px] mx-auto sm:max-w-4xl">
          <div className="animate-fadeUp mb-5" style={{ animationDelay: '0.1s' }}>
            <Link
              to="#pricing"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-solid)] px-3.5 py-2 text-xs font-semibold text-[var(--text2)] no-underline transition-colors hover:bg-[var(--surface2)] hover:text-[var(--text)]"
            >
              <Sparkles size={13} className="text-[var(--pri)]" />
              Free Preview: 10 credits, no card required
              <ArrowRight size={13} className="text-[var(--text3)]" />
            </Link>
          </div>

          <div className="animate-fadeUp" style={{ animationDelay: '0.15s' }}>
            <h1
              className="text-[2.45rem] sm:text-5xl md:text-6xl lg:text-[5rem] text-[var(--text)] mb-6 leading-[1.04] sm:leading-[1.08]"
              style={homeHeadlineStyle}
            >
              <span className="hidden sm:inline">
                Turn proven YouTube ideas
                <br />
                into scripts.
              </span>
              <span className="sm:hidden">
                Turn YouTube
                <br />
                ideas into
                <br />
                scripts.
              </span>
            </h1>
          </div>

          {/* Hero stat */}
          <div className="animate-fadeUp inline-flex items-center gap-6 sm:gap-10 mb-6 px-8 py-5 rounded-2xl" style={{ animationDelay: '0.25s', background: 'var(--surface-solid)', border: '1px solid var(--border)', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl text-[var(--text3)] line-through opacity-60" style={homeHeadlineStyle}>3-5 hrs</div>
              <div className="text-[10px] uppercase tracking-wider text-[var(--text3)] mt-1">before</div>
            </div>
            <ArrowRight size={20} className="text-[var(--pri)]" />
            <div className="text-center">
              <div className="text-3xl sm:text-4xl text-[var(--pri)]" style={homeHeadlineStyle}>5 min</div>
              <div className="text-[10px] uppercase tracking-wider text-[var(--pri)] mt-1">with Scripti</div>
            </div>
          </div>

          {/* Social proof pill */}
          <div className="animate-fadeUp mb-6" style={{ animationDelay: '0.28s' }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: 'var(--surface-solid)', border: '1px solid var(--border)' }}>
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#22c55e' }} />
              <span className="text-xs font-medium text-[var(--text2)]">
                {totalGenerations > 0 ? `${formatCount(totalGenerations)} scripts generated` : '1,200+ creators planning videos faster'}
              </span>
            </div>
          </div>

          <div className="animate-fadeUp mb-6 hidden w-full max-w-2xl grid-cols-3 gap-2 mx-auto sm:grid sm:gap-3" style={{ animationDelay: '0.3s' }}>
            {heroProof.map((item) => (
              <div key={item.label} className="min-w-0 rounded-xl px-2 py-3 sm:px-3" style={{ background: 'var(--surface-solid)', border: '1px solid var(--border)' }}>
                <div className="text-lg sm:text-2xl text-[var(--pri)]" style={homeHeadlineStyle}>{item.value}</div>
                <div className="text-[9px] sm:text-[10px] uppercase tracking-wider leading-tight text-[var(--text3)]">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="animate-fadeUp mb-6 flex flex-col items-center justify-center gap-2 sm:hidden" style={{ animationDelay: '0.3s' }}>
            <span className="max-w-full rounded-full px-3 py-1.5 text-[10px] font-semibold text-[var(--pri)]" style={{ background: 'var(--surface-solid)', border: '1px solid var(--border)' }}>
              85,000+ scripts generated
            </span>
            <span className="max-w-full rounded-full px-3 py-1.5 text-[10px] font-semibold text-[var(--pri)]" style={{ background: 'var(--surface-solid)', border: '1px solid var(--border)' }}>
              ~4 hrs saved per video
            </span>
          </div>

          <div className="animate-fadeUp mb-6 flex flex-wrap items-center justify-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.08em] sm:tracking-[0.14em] text-[var(--text3)]" style={{ animationDelay: '0.3s' }}>
            <span>Signals</span>
            <ArrowRight size={13} className="text-[var(--pri)]" />
            <span>Remix</span>
            <ArrowRight size={13} className="text-[var(--pri)]" />
            <span>Script + package</span>
          </div>

          <div className="animate-fadeUp" style={{ animationDelay: '0.32s' }}>
            <p className="text-base sm:text-lg text-[var(--text2)] leading-[1.7] max-w-xs sm:max-w-lg mx-auto mb-8" style={{ fontFamily: 'var(--font)' }}>
              Find breakout topics, turn them into original angles, and generate a voice-matched script, title, description, and thumbnail concept in minutes.
            </p>
          </div>

          <div className="animate-fadeUp" style={{ animationDelay: '0.38s' }}>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate(isAuthenticated ? '/create' : '#pricing')}
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white cursor-pointer border-none transition-all duration-300 hover:shadow-lg"
              style={{ background: 'linear-gradient(135deg, #e85d4a, #f4a261)' }}
            >
              {startCta(isAuthenticated)}
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => navigate('#how-it-works')}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-6 py-4 text-base font-semibold text-[var(--text)] cursor-pointer bg-[var(--surface-solid)] transition-all duration-300 hover:bg-[var(--surface2)]"
            >
              See the 5-minute workflow
              <ChevronRight size={16} />
            </button>
            </div>
            {!isAuthenticated && (
              <p className="mx-auto mt-4 max-w-xs text-xs font-medium text-[var(--text2)] sm:max-w-none sm:text-sm">
                No credit card required &middot; 10 trial credits &middot; Research, script, and packaging included
              </p>
            )}
          </div>

          {/* Product mockup */}
          <div className="animate-fadeUp" style={{ animationDelay: '0.42s' }}>
            <HeroMockup />
          </div>
        </div>
      </div>

      {/* Scroll-demo section omitted in the standalone build. */}

      <ConversionPathSection onSelect={navigate} />

      {/* ── 3. HOW IT WORKS ── */}
      <HowItWorksSection />

      {/* ── 4. SOCIAL PROOF ── */}
      <SocialProofSection totalGenerations={totalGenerations} />

      {/* ── 5. OBJECTION HANDLING ── */}
      <ObjectionHandlingSection />

      {/* ── 6. PRICING ── */}
      <div
        id="pricing"
        ref={pricingRef}
        className="max-w-5xl mx-auto px-4 sm:px-8 py-14 transition-all duration-700"
        style={{
          opacity: pricingInView ? 1 : 0,
          transform: pricingInView ? 'translateY(0)' : 'translateY(24px)',
        }}
      >
        <div className="text-center mb-10">
          <p className="text-xs font-medium text-[var(--pri)] uppercase tracking-widest mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
            Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl text-[var(--text)] mb-3" style={homeHeadlineStyle}>
            Start with the full workflow. <em className="text-[var(--pri)]">Pay when it sticks.</em>
          </h2>
          <p className="text-sm text-[var(--text3)] max-w-lg mx-auto">
            Your first 10 credits cover research, scripts, titles, descriptions, and thumbnail concepts. No card required.
          </p>
        </div>

        <PricingGrid
          isAuthenticated={isAuthenticated}
          onUpgrade={() => navigate('#pricing')}
          startSlide={1}
        />
        <div className="text-center mt-6">
          <Link to="#faq" className="text-[var(--pri)] text-sm font-medium no-underline hover:underline">
            Questions before you start? Read the FAQ &rarr;
          </Link>
        </div>
      </div>

      {/* ── 7. FAQ ── */}
      <FAQSection />

      {/* ── 9. FINAL CTA ── */}
      <FinalCTASection />
      <footer className="mx-auto max-w-5xl px-4 sm:px-8 pb-32 pt-4 text-center">
        <Link to="#pricing" className="text-xs font-medium text-[var(--text3)] no-underline hover:text-[var(--pri)]">
          Developers: ScriptiKit API and MCP access are included on Pro.
        </Link>
      </footer>
      <StickyCTA isAuthenticated={isAuthenticated} onStart={navigate} />
    </div>
  )
}
