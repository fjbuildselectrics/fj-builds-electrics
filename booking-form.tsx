import { useState, type FormEvent } from 'react'

export function BookingForm({ trade, phone, services }: { trade: 'Bricklaying' | 'Electrical'; phone: string; services: string[] }) {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const contact = String(form.get('contact') || '').trim()
    const postcode = String(form.get('postcode') || '').trim()
    const service = String(form.get('service') || '').trim()
    const details = String(form.get('details') || '').trim()
    if (!name || !contact || !service) { setError('Please complete your name, contact details and service required.'); return }
    const message = `Hello, I would like to enquire about ${trade.toLowerCase()} work.\nName: ${name}\nContact: ${contact}\nPostcode: ${postcode || 'Not supplied'}\nService: ${service}\nDetails: ${details || 'I can provide more details when contacted.'}`
    const digits = phone.replace(/\D/g, '')
    const international = digits.startsWith('0') ? `44${digits.slice(1)}` : digits
    window.open(`https://wa.me/${international}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setSent(true)
    setError('')
  }
  return <form className="booking-form" onSubmit={submit}>
    <div className="form-intro"><span>ENQUIRY FORM</span><p>Tell us a little about the job. Your message will open in WhatsApp so you can review and send it.</p></div>
    <label>Your name<input name="name" autoComplete="name" required placeholder="Full name" /></label>
    <label>Phone or email<input name="contact" autoComplete="tel" required placeholder="How should we contact you?" /></label>
    <label>Job postcode <span className="optional">(optional)</span><input name="postcode" autoComplete="postal-code" placeholder="e.g. BL9 0AA" /></label>
    <label>Service required<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service}>{service}</option>)}</select></label>
    <label>Tell us about the work <span className="optional">(optional)</span><textarea name="details" rows={4} placeholder="Describe the job, preferred timing and any useful details." /></label>
    {error && <p className="form-error" role="alert">{error}</p>}
    {sent && <p className="form-success" role="status">WhatsApp has opened with your enquiry. Please press send there to submit it. No booking is confirmed until we reply.</p>}
    <button className="form-submit" type="submit">Continue to WhatsApp <span>↗</span></button>
    <p className="form-note">Submitting this form opens a message for you to review. Your enquiry is not sent until you press send in WhatsApp.</p>
  </form>
}
