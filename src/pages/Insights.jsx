const posts = [
  { date: '18 Jul 2026', title: 'Onion prices ahead of the new harvest season', tag: 'Market' },
  { date: '02 Jun 2026', title: 'What EU buyers ask for in a COA', tag: 'Compliance' },
  { date: '14 Apr 2026', title: 'Container availability out of Nhava Sheva', tag: 'Logistics' },
  { date: '22 Feb 2026', title: 'Notes from a buyer visit to our Nashik supply belt', tag: 'Sourcing' },
  { date: '05 Jan 2026', title: 'A short guide to onion powder mesh sizes', tag: 'Product' },
]

export default function Insights() {
  return (
    <section className="wrap" style={{ paddingTop: 64, paddingBottom: 96 }}>
      <span className="eyebrow">Insights</span>
      <h1 style={{ fontSize: 42, marginTop: 16, maxWidth: '20ch' }}>Notes from the export desk.</h1>

      <div className="post-list" style={{ marginTop: 48 }}>
        {posts.map((p) => (
          <div className="post-row" key={p.title}>
            <span className="date">{p.date}</span>
            <h3>{p.title}</h3>
            <span className="tag">{p.tag}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
