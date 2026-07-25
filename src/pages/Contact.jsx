import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="wrap" style={{ paddingTop: 64, paddingBottom: 96 }}>
      <span className="eyebrow">Contact</span>
      <h1 style={{ fontSize: 42, marginTop: 16, maxWidth: '20ch' }}>Let's talk about your next shipment.</h1>
      <p style={{ marginTop: 20, maxWidth: '58ch', fontSize: 16 }}>
        Tell us your destination port, product and expected volume, and
        we'll come back with a formal quote and sample availability.
      </p>

      <div className="grid-2" style={{ marginTop: 48, alignItems: 'start' }}>
        <form onSubmit={handleSubmit} style={{ maxWidth: 460 }}>
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input id="name" type="text" placeholder="Your full name" required />
          </div>
          <div className="form-field">
            <label htmlFor="company">Company</label>
            <input id="company" type="text" placeholder="Company name" />
          </div>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="name@company.com" required />
          </div>
          <div className="form-field">
            <label htmlFor="country">Country / region</label>
            <select id="country" defaultValue="">
              <option value="" disabled>Select a region</option>
              <option>Japan</option>
              <option>Africa</option>
              <option>Australia</option>
              <option>Europe</option>
              <option>Other</option>
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" placeholder="Product, expected volume, and target shipment month" required />
          </div>
          <button type="submit" className="btn btn-primary">
            {sent ? 'Sent — thank you' : 'Send enquiry'}
          </button>
        </form>

        <div>
          <div className="card" style={{ marginBottom: 20 }}>
            <span className="num">Head office</span>
            <h3>Blivantra Global Pvt. Ltd.</h3>
            <p style={{ marginTop: 8 }}>
              G20, Enaam Sambhav, BKC<br />
              Mumbai 400051, Maharashtra, India
            </p>
            <p style={{ marginTop: 16 }}>
              export@blivantraglobal.com<br />
              <a href="tel:+919082312470">+91 90823 12470</a><br />
              <a href="tel:+919619811811">+91 96198 11811</a>
            </p>
            <p style={{ marginTop: 16 }}>
              <a href="https://wa.me/919082312470" target="_blank" rel="noopener noreferrer">WhatsApp +91 90823 12470</a><br />
              <a href="https://wa.me/919619811811" target="_blank" rel="noopener noreferrer">WhatsApp +91 96198 11811</a>
            </p>
            <p style={{ marginTop: 16 }}>Monday–Saturday, IST business hours</p>
          </div>

          <div className="map-frame" style={{ height: 280 }}>
            <iframe
              title="Blivantra Global location — G20, Enaam Sambhav, BKC, Mumbai"
              loading="lazy"
              src="https://maps.google.com/maps?q=Enam%20Sambhav%2C%20Bandra%20Kurla%20Complex%2C%20Mumbai%20400051&z=16&output=embed"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
