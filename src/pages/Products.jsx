import Swatch from '../components/Swatch.jsx'
import ProductPhoto from '../components/ProductPhoto.jsx'
import { catalogue } from '../data/catalogue.js'

const featured = [
  {
    variant: 'onion',
    photo: 'onionPowder',
    title: 'Dehydrated white onion powder',
    body: 'Fine-milled from A-grade onions, consistent colour and pungency, packed to retain aroma over long transit.',
    specs: [
      ['Moisture', '≤ 6%'],
      ['Mesh size', '100–120 mesh (custom available)'],
      ['Purity', '99.9% min, free from extraneous matter'],
      ['Colour', 'Creamy white'],
      ['Packing', '20kg net, moisture-barrier liner'],
      ['Shelf life', '24 months from production'],
    ],
  },
  {
    variant: 'onion',
    photo: 'redPowder',
    title: 'Dehydrated red onion powder',
    body: 'Sharper flavour profile and deeper colour, popular with seasoning and snack manufacturers.',
    specs: [
      ['Moisture', '≤ 6%'],
      ['Mesh size', '100–120 mesh (custom available)'],
      ['Purity', '99.9% min'],
      ['Colour', 'Light pink to red-brown'],
      ['Packing', '20kg net, moisture-barrier liner'],
      ['Shelf life', '24 months from production'],
    ],
  },
  {
    variant: 'garlic',
    photo: 'onionPowder',
    title: 'Garlic powder — premium',
    body: 'Creamy white grade, processed on the same quality-controlled line as our onion range.',
    specs: [
      ['Moisture', '≤ 6.5%'],
      ['Colour', 'Creamy white'],
      ['Allicin', 'Retained, lab-verified per batch'],
      ['Purity', '99.8% min'],
      ['Packing', '25kg net, moisture-barrier liner'],
      ['Shelf life', '24 months from production'],
    ],
  },
  {
    variant: 'flame',
    photo: 'redPowder',
    title: 'Premium fried onion — red, coated',
    body: 'Crisp-fried and coated for extended shelf stability, supplied fresh, dehydrated or coated to spec.',
    specs: [
      ['Moisture', '≤ 4%'],
      ['Form', 'Fresh / dehydrated / coated'],
      ['Colour', 'Golden red'],
      ['Oil content', 'Within food-grade limits, batch tested'],
      ['Packing', '10–15kg net'],
      ['Shelf life', '9 months from production'],
    ],
  },
]

export default function Products() {
  return (
    <section className="wrap" style={{ paddingTop: 64, paddingBottom: 96 }}>
      <span className="eyebrow">Products</span>
      <h1 style={{ fontSize: 42, marginTop: 16, maxWidth: '20ch' }}>Onion first — and a full export catalogue behind it.</h1>
      <p style={{ marginTop: 20, maxWidth: '58ch', fontSize: 16 }}>
        All products are processed to export specification, packed in
        moisture-barrier bags inside export cartons, and tested by an
        accredited third-party lab before dispatch.
      </p>

      <div className="section-head" style={{ marginTop: 56, marginBottom: 28 }}>
        <span className="eyebrow">Signature lines</span>
        <h2 style={{ fontSize: 24 }}>Open a product for its full quality specification.</h2>
      </div>
      <div className="grid-3">
        {featured.map((p) => (
          <div className="product-card" key={p.title}>
            <ProductPhoto variant={p.photo} height={150} />
            <div className="product-body">
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <details className="spec-toggle">
                <summary>Quality specification</summary>
                <table className="spec-table">
                  <tbody>
                    {p.specs.map(([label, value]) => (
                      <tr key={label}>
                        <td>{label}</td>
                        <td>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </details>
            </div>
          </div>
        ))}
      </div>

      <div className="section-head" style={{ marginTop: 72, marginBottom: 28 }}>
        <span className="eyebrow">Full catalogue</span>
        <h2 style={{ fontSize: 24 }}>76 items across 10 categories.</h2>
        <p style={{ marginTop: 10, fontSize: 14 }}>
          Every line below is available for sample and bulk order. Pack sizes
          shown are standard — custom packing is available for larger
          shipments.
        </p>
      </div>

      {catalogue.map((cat) => (
        <div className="cat-section" key={cat.name}>
          <div className="cat-head">
            {cat.photo ? (
              <div className="cat-photo">
                <ProductPhoto variant={cat.photo} height={44} showCredit={false} />
              </div>
            ) : (
              <Swatch variant={cat.icon} />
            )}
            <div>
              <h3>{cat.name}</h3>
              <div className="count">{cat.items.length} items</div>
            </div>
          </div>
          <table className="cat-table">
            <tbody>
              {cat.items.map(([desc, pack], i) => (
                <tr key={desc}>
                  <td className="sr">{String(i + 1).padStart(2, '0')}</td>
                  <td>{desc}</td>
                  <td className="pack">{pack}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </section>
  )
}
