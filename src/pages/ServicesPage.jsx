import { Armchair, Briefcase, Sparkles, UtensilsCrossed } from 'lucide-react'
import './ServicesPage.css'

const services = [
  {
    title: 'Fine Dining',
    description: 'An enjoyable restaurant dining experience with carefully prepared meals.',
    image: 'Villa Lounge.jpg',
    alt: 'Elegant IVORY CUISINE dining room',
    icon: UtensilsCrossed,
  },
  {
    title: 'Private Dining',
    description: 'A more personal dining experience for guests seeking privacy.',
    image: 'Presidential.jpg',
    alt: 'Refined private dining setting',
    icon: Armchair,
  },
  {
    title: 'Corporate Events',
    description: 'Dining arrangements for business meetings and corporate gatherings.',
    image: 'Golden cafe.jpg',
    alt: 'Spacious restaurant interior for corporate dining',
    icon: Briefcase,
  },
  {
    title: 'Special Celebrations',
    description: 'Dining experiences for birthdays, anniversaries and other special occasions.',
    image: 'Family Place.jpg',
    alt: 'Warm restaurant setting prepared for a celebration',
    icon: Sparkles,
  },
]

function ServicesPage() {
  return (
    <main className="services-page">
      <section className="services-page-hero" aria-labelledby="services-page-heading">
        <div className="services-page-heading">
          <p className="section-eyebrow">OUR SERVICES</p>
          <h1 id="services-page-heading">Our Services</h1>
          <p>
            Discover thoughtful dining experiences for everyday meals, private gatherings, professional occasions and memorable celebrations.
          </p>
        </div>
      </section>

      <section className="services-cards-section" aria-label="IVORY CUISINE services">
        <div className="services-cards">
          {services.map(({ title, description, image, alt, icon: Icon }) => (
            <article className="service-card" key={title}>
              <div className="service-card-image">
                <img
                  src={`/images/parts of restaurant/${encodeURIComponent(image)}`}
                  alt={alt}
                  loading="lazy"
                />
              </div>
              <div className="service-card-content">
                <div className="service-card-icon">
                  <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="services-reservation" aria-labelledby="services-reservation-heading">
        <div className="services-reservation-inner">
          <p className="section-eyebrow">PLAN YOUR VISIT</p>
          <h2 id="services-reservation-heading">Reserve a Dining Experience</h2>
          <p>
            Speak with IVORY CUISINE about fine dining, private arrangements or a special occasion.
          </p>
          <div className="services-reservation-actions">
            <a className="services-reservation-primary" href="tel:09067247221">
              Call 09067247221
            </a>
            <a className="services-reservation-secondary" href="mailto:info@ivorycuisine.org">
              info@ivorycuisine.org
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ServicesPage
