import { Link } from 'react-router-dom'

const tiers = [
  {
    name: 'Sample order',
    unit: 'for qualification',
    features: ['0.5–2 kg sample packs', 'Couriered with COA', 'Turnaround within 5 working days'],
  },
  {
    name: 'Bulk export — FOB',
    unit: 'per container order',
    features: [
      'Minimum order 1 x 20ft container',
      'Standard export cartons, 25kg net',
      'Phytosanitary & fumigation certificate',
      'Flexible payment terms for repeat buyers',
    ],
    featured: true,
  },
  {
    name: 'Private label',
    unit: 'custom packaging',
    features: [
      'Custom pack sizes & branding',
      'Retail-ready or bulk formats',
      'Formulation support for blends',
      'Dedicated production scheduling',
    ],
  },
]

export default function ExportTerms() {
  return (
    <section className="wrap" style={{ paddingTop: 64, paddingBottom: 96 }}>
      <span className="eyebrow">Export terms</span>
      <h1 style={{ fontSize: 42, marginTop: 16, maxWidth: '20ch' }}>How we structure an order.</h1>
      <p style={{ marginTop: 20, maxWidth: '58ch', fontSize: 16 }}>
        Pricing depends on volume, packaging and Incoterm — every quote is
        confirmed in writing after we understand your specification. Below is
        how most engagements start.
      </p>

      <div className="badge-row" style={{ marginTop: 24 }}>
        <a href="tel:+919082312470" className="badge">Call +91 90823 12470</a>
        <a href="tel:+919619811811" className="badge">Call +91 96198 11811</a>
        <a href="https://wa.me/919082312470" target="_blank" rel="noopener noreferrer" className="badge">WhatsApp +91 90823 12470</a>
        <a href="https://wa.me/919619811811" target="_blank" rel="noopener noreferrer" className="badge">WhatsApp +91 96198 11811</a>
      </div>

      <div className="grid-3" style={{ marginTop: 40, alignItems: 'stretch' }}>
        {tiers.map((t) => (
          <div className={`term-card ${t.featured ? 'featured' : ''}`} key={t.name}>
            {t.featured && <span className="tag">Most common</span>}
            <h3>{t.name}</h3>
            <div className="amount">Get a quote</div>
            <p style={{ fontSize: 13 }}>{t.unit}</p>
            <ul>
              {t.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <Link to="/contact" className="btn btn-ghost">Get a quote</Link>
          </div>
        ))}
      </div>

      <p style={{ marginTop: 32, fontSize: 13 }}>
        CIF and CFR terms available for select destinations — mention your
        preferred Incoterm when you enquire, or call us directly on the
        numbers above.
      </p>
    </section>
  )
}
