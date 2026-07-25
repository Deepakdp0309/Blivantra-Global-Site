import { Link } from 'react-router-dom'
import OnionMark from '../components/OnionMark.jsx'
import TradeRouteMap from '../components/TradeRouteMap.jsx'
import ProductPhoto from '../components/ProductPhoto.jsx'
import NavyBackdrop from '../components/NavyBackdrop.jsx'
import Parallax from '../components/Parallax.jsx'

export default function Home() {
  return (
    <>
      <section className="hero wrap">
        <div>
          <span className="eyebrow">Dehydrated food exports, from India</span>
          <h1>Fields to <em>freight</em>,<br />without losing what<br />makes it good.</h1>
          <p className="lede">
            Blivantra Global Private Limited processes and exports premium
            dehydrated onion powder and vegetable products, shipped to buyers
            across Japan, Africa, Australia and Europe.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">Request a quote</Link>
            <Link to="/products" className="btn btn-ghost">View products</Link>
          </div>
          <div className="hero-stats">
            <div>
              <div className="stat-num">4</div>
              <div className="stat-label">Export regions</div>
            </div>
            <div>
              <div className="stat-num">100%</div>
              <div className="stat-label">Purely export-focused</div>
            </div>
            <div>
              <div className="stat-num">A+</div>
              <div className="stat-label">Grade dehydrated onion</div>
            </div>
          </div>
        </div>
        <Parallax speed={0.1}>
          <OnionMark />
        </Parallax>
      </section>

      <section className="on-navy">
        <NavyBackdrop />
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Where we ship</span>
            <h2 style={{ color: '#fff' }}>A global buyer base, one origin.</h2>
            <p style={{ marginTop: 12 }}>
              Every consignment leaves Mumbai under strict quality control,
              routed to long-standing partners across four continents.
            </p>
          </div>
          <TradeRouteMap />
        </div>
      </section>

      <section className="wrap">
        <div className="section-head">
          <span className="eyebrow">The range</span>
          <h2>Built around onion, and beyond it.</h2>
        </div>
        <div className="grid-3">
          <div className="product-card">
            <ProductPhoto variant="onionPowder" height={150} />
            <div className="product-body">
              <span className="num">Signature</span>
              <h3>Dehydrated onion powder</h3>
              <p>Our core product — fine-milled, consistent colour and pungency, packed to retain aroma over long transit.</p>
            </div>
          </div>
          <div className="product-card">
            <ProductPhoto variant="spicePowder" height={150} />
            <div className="product-body">
              <span className="num">Also available</span>
              <h3>Onion flakes &amp; granules</h3>
              <p>Toasted and natural variants, sized to customer specification for food manufacturing lines.</p>
            </div>
          </div>
          <div className="product-card">
            <ProductPhoto variant="garlic" height={150} />
            <div className="product-body">
              <span className="num">Full line</span>
              <h3>Other dehydrated vegetables</h3>
              <p>Garlic, carrot, cabbage and seasonal lines processed to the same export-grade standard.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <span className="eyebrow">Where it starts</span>
          <h2>Grown in India, before it's dried.</h2>
        </div>
        <div style={{ position: 'relative', borderRadius: 4, overflow: 'hidden' }}>
          <ProductPhoto variant="farm" height={340} pan={true} showCredit={true} />
        </div>
        <p style={{ marginTop: 16, maxWidth: '58ch', fontSize: 14 }}>
          Every batch begins on Indian farmland before it reaches our
          dehydration lines — the same origin behind every powder, flake and
          granule we export.
        </p>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <span className="eyebrow">Trust</span>
          <h2>Compliant by default.</h2>
        </div>
        <div className="badge-row">
          <span className="badge">FSSAI licensed</span>
          <span className="badge">APEDA registered exporter</span>
          <span className="badge">ISO 22000 process controls</span>
          <span className="badge">Third-party lab testing on every batch</span>
        </div>
        <p style={{ marginTop: 16, fontSize: 13 }}>
          Certification numbers available on request — happy to share documentation ahead of first order.
        </p>
      </section>
    </>
  )
}
