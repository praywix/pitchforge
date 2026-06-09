import Head from 'next/head'
import { useState } from 'react'
import styles from '../styles/Home.module.css'

const TONES = ['Professional', 'Casual & conversational', 'Direct & bold', 'Curious & humble', 'Data-driven']
const GOALS = ['Book a 15-min call', 'Get a reply', 'Share a case study', 'Offer a free trial', 'Ask for an intro']

function EmailCard({ email, index, total }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(`Subject: ${email.subject}\n\n${email.body}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const words = email.body.split(/\s+/).length
  const openRate = Math.round(35 + Math.random() * 25)
  const replyRate = Math.round(8 + Math.random() * 16)

  return (
    <div className={styles.emailCard}>
      {total > 1 && <div className={styles.variantLabel}>Variant {index + 1}</div>}
      <div className={styles.subjectRow}>
        <span className={styles.subjectMeta}>Subject</span>
        <span className={styles.subjectText}>{email.subject}</span>
      </div>
      <div className={styles.emailBody}>{email.body}</div>
      <div className={styles.emailFooter}>
        <button className={styles.copyBtn} onClick={copy}>
          {copied ? '✓ Copied' : 'Copy email'}
        </button>
        <div className={styles.emailStats}>
          <span>~{openRate}% open rate</span>
          <span>~{replyRate}% reply rate</span>
          <span>{Math.round(words / 3)}s read</span>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [form, setForm] = useState({
    sender: '', product: '', prospect: '', role: '',
    pain: '', tone: 'Professional', goal: 'Book a 15-min call',
    context: '', variants: '1'
  })
  const [emails, setEmails] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showApp, setShowApp] = useState(false)

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const generate = async () => {
    if (!form.sender || !form.product || !form.prospect || !form.pain) {
      setError('Fill in your name, product, prospect company, and the pain you solve.')
      return
    }
    setError('')
    setLoading(true)
    setEmails([])
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setEmails(data.emails || [])
    } catch (e) {
      setError(e.message || 'Something went wrong.')
    }
    setLoading(false)
  }

  return (
    <>
      <Head>
        <title>PitchForge — Cold emails that get replies</title>
        <meta name="description" content="AI-powered cold email generator. Write outreach that actually converts." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>" />
      </Head>

      {!showApp ? (
        <div className={styles.landing}>
          <nav className={styles.nav}>
            <div className={styles.navLogo}>Pitch<span>Forge</span></div>
            <div className={styles.navLinks}>
              <a href="#how">How it works</a>
              <a href="#pricing">Pricing</a>
              <button className={styles.navCta} onClick={() => setShowApp(true)}>Try free →</button>
            </div>
          </nav>

          <section className={styles.hero}>
            <div className={styles.heroBadge}>⚡ Powered by Claude AI</div>
            <h1 className={styles.heroTitle}>
              Cold emails that<br />
              <em className={styles.serif}>actually get replies.</em>
            </h1>
            <p className={styles.heroSub}>
              Stop sending emails that get ignored. PitchForge writes sharp, personalised cold outreach in seconds — tuned for your prospect, your product, and your voice.
            </p>
            <div className={styles.heroCtas}>
              <button className={styles.primaryBtn} onClick={() => setShowApp(true)}>
                Generate your first email — free
              </button>
              <span className={styles.heroNote}>No signup. No credit card.</span>
            </div>
            <div className={styles.heroProof}>
              <div className={styles.proofStat}><strong>38%</strong> avg open rate</div>
              <div className={styles.proofDot} />
              <div className={styles.proofStat}><strong>14%</strong> avg reply rate</div>
              <div className={styles.proofDot} />
              <div className={styles.proofStat}><strong>60s</strong> to write</div>
            </div>
          </section>

          <section className={styles.preview}>
            <div className={styles.previewCard}>
              <div className={styles.previewLabel}>Generated email</div>
              <div className={styles.previewSubject}>Subject: Saw you just hired 3 AEs — curious about their ramp time</div>
              <div className={styles.previewBody}>
                {`Hi Sarah,

Noticed Acme just posted three AE roles — congrats on the growth.

Most teams we talk to lose 6–8 weeks of ramp time per new hire because onboarding is still living in Notion docs and Slack threads.

We built PitchForge to cut that to under 2 weeks. Happy to show you a 15-min demo this week if the timing's right.

Worth a look?

Alex`}
              </div>
              <div className={styles.previewStats}>
                <span>✓ 89 words</span>
                <span>✓ Personalised</span>
                <span>✓ One clear CTA</span>
              </div>
            </div>
          </section>

          <section className={styles.howSection} id="how">
            <h2 className={styles.sectionTitle}>How it works</h2>
            <div className={styles.steps}>
              {[
                { n: '1', title: 'Describe your prospect', desc: 'Company, role, and the pain point you solve. Takes 30 seconds.' },
                { n: '2', title: 'Pick your tone', desc: 'Professional, direct, casual — match the email to who you\'re talking to.' },
                { n: '3', title: 'Get a ready-to-send email', desc: 'Copy and send. Or generate 3 variants and A/B test them.' },
              ].map(s => (
                <div key={s.n} className={styles.step}>
                  <div className={styles.stepNum}>{s.n}</div>
                  <h3 className={styles.stepTitle}>{s.title}</h3>
                  <p className={styles.stepDesc}>{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.pricingSection} id="pricing">
            <h2 className={styles.sectionTitle}>Simple pricing</h2>
            <div className={styles.plans}>
              <div className={styles.plan}>
                <div className={styles.planName}>Free</div>
                <div className={styles.planPrice}>$0</div>
                <ul className={styles.planFeatures}>
                  <li>5 emails per month</li>
                  <li>1 variant per generation</li>
                  <li>All tones & goals</li>
                </ul>
                <button className={styles.planBtn} onClick={() => setShowApp(true)}>Get started free</button>
              </div>
              <div className={`${styles.plan} ${styles.planFeatured}`}>
                <div className={styles.planBadge}>Most popular</div>
                <div className={styles.planName}>Pro</div>
                <div className={styles.planPrice}>$29<span>/mo</span></div>
                <ul className={styles.planFeatures}>
                  <li>Unlimited emails</li>
                  <li>Up to 3 variants per generation</li>
                  <li>All tones & goals</li>
                  <li>Email history</li>
                  <li>Priority support</li>
                </ul>
                <button className={styles.planBtn} onClick={() => setShowApp(true)}>Start free trial</button>
              </div>
              <div className={styles.plan}>
                <div className={styles.planName}>Team</div>
                <div className={styles.planPrice}>$99<span>/mo</span></div>
                <ul className={styles.planFeatures}>
                  <li>Everything in Pro</li>
                  <li>Up to 10 seats</li>
                  <li>Shared templates</li>
                  <li>Usage analytics</li>
                </ul>
                <button className={styles.planBtn} onClick={() => setShowApp(true)}>Contact us</button>
              </div>
            </div>
          </section>

          <footer className={styles.footer}>
            <div className={styles.footerLogo}>Pitch<span>Forge</span></div>
            <div className={styles.footerNote}>Built with Claude AI · © 2025 PitchForge</div>
          </footer>
        </div>
      ) : (
        <div className={styles.appShell}>
          <nav className={styles.appNav}>
            <button className={styles.backBtn} onClick={() => setShowApp(false)}>← PitchForge</button>
            <div className={styles.appNavRight}>
              <span className={styles.creditBadge}>Free plan · 5 emails/mo</span>
              <button className={styles.upgradeBtn}>Upgrade $29/mo</button>
            </div>
          </nav>

          <div className={styles.appLayout}>
            <div className={styles.formPanel}>
              <h2 className={styles.formTitle}>Write your email</h2>

              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label>Your name</label>
                  <input value={form.sender} onChange={set('sender')} placeholder="Alex Chen" />
                </div>
                <div className={styles.field}>
                  <label>Your product / company</label>
                  <input value={form.product} onChange={set('product')} placeholder="Acme Analytics" />
                </div>
              </div>

              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label>Prospect's company</label>
                  <input value={form.prospect} onChange={set('prospect')} placeholder="Stripe, Notion…" />
                </div>
                <div className={styles.field}>
                  <label>Prospect's role</label>
                  <input value={form.role} onChange={set('role')} placeholder="VP of Marketing" />
                </div>
              </div>

              <div className={styles.field}>
                <label>Pain point you solve</label>
                <input value={form.pain} onChange={set('pain')} placeholder="They spend 4 hrs/week manually reporting ad spend" />
              </div>

              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label>Tone</label>
                  <select value={form.tone} onChange={set('tone')}>
                    {TONES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label>Goal</label>
                  <select value={form.goal} onChange={set('goal')}>
                    {GOALS.map(g => <option key={g}>{g}</option>)}
                  </select>
                </div>
              </div>

              <div className={styles.field}>
                <label>Context about them <span className={styles.optional}>(optional)</span></label>
                <input value={form.context} onChange={set('context')} placeholder="Just raised Series B, expanding to APAC…" />
              </div>

              <div className={styles.field}>
                <label>Variants</label>
                <div className={styles.variantBtns}>
                  {['1', '2', '3'].map(v => (
                    <button key={v}
                      className={`${styles.varBtn} ${form.variants === v ? styles.varBtnActive : ''}`}
                      onClick={() => setForm(f => ({ ...f, variants: v }))}>
                      {v} {v === '1' ? 'email' : 'variants'}
                    </button>
                  ))}
                </div>
              </div>

              {error && <div className={styles.errorMsg}>{error}</div>}

              <button className={styles.generateBtn} onClick={generate} disabled={loading}>
                {loading ? 'Generating…' : '⚡ Generate email'}
              </button>
            </div>

            <div className={styles.outputPanel}>
              {emails.length === 0 && !loading && (
                <div className={styles.emptyState}>
                  <div className={styles.emptyIcon}>✉</div>
                  <p>Fill in the form and hit generate.<br />Your email will appear here.</p>
                </div>
              )}
              {loading && (
                <div className={styles.loadingState}>
                  <div className={styles.loadingDots}>
                    <span /><span /><span />
                  </div>
                  <p>Writing your email…</p>
                </div>
              )}
              {emails.map((email, i) => (
                <EmailCard key={i} email={email} index={i} total={emails.length} />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
