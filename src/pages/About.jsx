import TradeRouteMap from '../components/TradeRouteMap.jsx'
import NavyBackdrop from '../components/NavyBackdrop.jsx'
import ProductPhoto from '../components/ProductPhoto.jsx'

export default function About() {
  return (
    <>
      <section className="wrap" style={{ paddingTop: 64 }}>
        <span className="eyebrow">About Blivantra Global</span>
        <h1 style={{ fontSize: 42, marginTop: 16, maxWidth: '20ch' }}>
          A company built <em>purely</em> around export.
        </h1>
        <p style={{ marginTop: 24, maxWidth: '62ch', fontSize: 17 }}>
          Blivantra Global Private Limited is an India-based exporter of
          dehydrated food products, headquartered in Mumbai. We work
          exclusively with international buyers — food manufacturers,
          importers and distributors — across Japan, Africa, Australia and
          Europe. Onion powder is our founding product; our processing
          partners also produce a wider range of dehydrated vegetables to the
          same standard.
        </p>

        <div style={{ marginTop: 40, borderRadius: 4, overflow: 'hidden' }}>
          <ProductPhoto variant="farm" height={280} />
        </div>

        <div className="section-head" style={{ marginTop: 64 }}>
          <span className="eyebrow">What guides us</span>
          <h2>Three commitments.</h2>
        </div>
        <div className="grid-3">
          <div className="card">
            <span className="num">01</span>
            <h3>Consistency, batch to batch</h3>
            <p>Moisture, colour and mesh size held to spec, so a repeat order tastes and performs like the first.</p>
          </div>
          <div className="card">
            <span className="num">02</span>
            <h3>Documentation, done right</h3>
            <p>Phytosanitary certificates, COAs and export paperwork prepared before your shipment is due, not after.</p>
          </div>
          <div className="card">
            <span className="num">03</span>
            <h3>Direct relationships</h3>
            <p>No intermediaries between our processing units and your import desk — clearer pricing, faster answers.</p>
          </div>
        </div>
      </section>

      <section className="on-navy">
        <NavyBackdrop />
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Our footprint</span>
            <h2 style={{ color: '#fff' }}>Headquartered in Mumbai, shipping worldwide.</h2>
          </div>
          <TradeRouteMap />
        </div>
      </section>
    </>
  )
}
