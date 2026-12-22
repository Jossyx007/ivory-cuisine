import { useState } from 'react'
import './ContactPage.css'

const enquiryTypes = [
  'Reservation',
  'Private Dining',
  'Corporate Event',
  'Special Celebration',
  'General Enquiry',
]

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  enquiryType: 'Reservation',
  message: '',
}

function ContactPage() {
  const [form, setForm] = useState(initialForm)
  const [confirmation, setConfirmation] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity()
      return
    }

    setConfirmation('Thank you. Your enquiry details have been validated successfully. This demonstration does not send or store your information. Please call or email us directly to make contact.')
    setForm(initialForm)
  }

  return (
    <main className="contact-page">
      <section className="contact-page-hero" aria-labelledby="contact-heading">
        <div className="contact-page-heading">
          <p className="section-eyebrow">RESERVATIONS AND ENQUIRIES</p>
          <h1 id="contact-heading">Get in Touch</h1>
          <p>
            We look forward to hearing from you about your next visit, a private gathering or a special occasion.
          </p>
        </div>
      </section>

      <section className="contact-content" aria-label="IVORY CUISINE contact information and enquiry form">
        <div className="contact-layout">
          <aside className="contact-details">
            <p className="section-eyebrow">CONTACT DETAILS</p>
            <h2>Speak With Us</h2>

            <div className="contact-detail-list">
              <div>
                <span>Phone</span>
                <a href="tel:09067247221">09067247221</a>
              </div>
              <div>
                <span>Email</span>
                <a href="mailto:info@ivorycuisine.org">info@ivorycuisine.org</a>
              </div>
              <div>
                <span>Location</span>
                <p>Abuja, Nigeria</p>
              </div>
            </div>

            <p className="contact-demo-note" id="contact-demo-note">
              This form is a front-end demonstration. It does not send or store enquiries. Please use the phone number or email address for direct contact.
            </p>
          </aside>

          <div className="contact-form-wrap">
            <p className="section-eyebrow">RESERVATION ENQUIRY</p>
            <h2>Send an Enquiry</h2>

            {confirmation && (
              <div className="form-confirmation" role="status">
                {confirmation}
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit} noValidate aria-describedby="contact-demo-note">
              <div className="form-row">
                <label htmlFor="full-name">Full name</label>
                <input
                  id="full-name"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="form-row">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="form-row">
                <label htmlFor="phone">Phone number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  required
                />
              </div>

              <div className="form-row">
                <label htmlFor="enquiry-type">Enquiry type</label>
                <select
                  id="enquiry-type"
                  name="enquiryType"
                  value={form.enquiryType}
                  onChange={handleChange}
                  required
                >
                  {enquiryTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="form-row form-row-full">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="6"
                  required
                />
              </div>

              <button className="contact-submit" type="submit">
                Submit Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ContactPage
