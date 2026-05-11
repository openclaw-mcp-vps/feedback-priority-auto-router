export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Customer Feedback
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Route customer feedback<br />
          <span className="text-[#58a6ff]">by business impact</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          AI-powered sentiment analysis enriched with MRR and churn risk data automatically escalates high-impact issues to the right team — before customers churn.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Get Started — $21/mo
        </a>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { title: 'AI Sentiment Analysis', desc: 'Classifies feedback tone and urgency in real time via webhook or API.' },
            { title: 'Customer Enrichment', desc: 'Pulls MRR, churn risk, and tier data to weight every piece of feedback.' },
            { title: 'Smart Routing', desc: 'Sends Slack or email alerts to the right team based on configurable rules.' },
          ].map((f) => (
            <div key={f.title} className="p-5 rounded-xl bg-[#161b22] border border-[#30363d]">
              <h3 className="text-white font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl bg-[#161b22] border border-[#30363d] p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Single Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$21<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-sm text-[#8b949e] mb-6">Everything included. Cancel anytime.</p>
          <ul className="text-sm text-left space-y-2 mb-8">
            {[
              'Unlimited feedback ingestion',
              'AI sentiment + priority scoring',
              'MRR & churn risk enrichment',
              'Slack & email routing',
              'Routing rules dashboard',
              'Analytics & reporting',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does feedback get into the system?',
              a: 'You can push feedback via a REST API endpoint or configure a webhook from your existing support tools like Intercom, Zendesk, or a custom form.',
            },
            {
              q: 'How is business impact calculated?',
              a: 'Each feedback item is scored using AI sentiment combined with customer data you provide — MRR, churn risk score, and account tier — to produce a weighted priority.',
            },
            {
              q: 'Can I customize routing rules?',
              a: 'Yes. The dashboard lets you define rules by priority threshold, customer segment, or keyword to route to specific Slack channels or email addresses.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="p-5 rounded-xl bg-[#161b22] border border-[#30363d]">
              <p className="font-semibold text-white mb-1">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#484f58]">
        © {new Date().getFullYear()} Feedback Priority Auto-Router. All rights reserved.
      </footer>
    </main>
  )
}
