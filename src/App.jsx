import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Armchair, ChefHat, MapPin, Plus, Sparkles, UtensilsCrossed } from 'lucide-react'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import MealsPage from './pages/MealsPage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import './App.css'

const trustItems = [
  { label: 'Premium Dining Experience', icon: UtensilsCrossed },
  { label: 'Freshly Prepared Meals', icon: ChefHat },
  { label: 'Elegant Restaurant Ambience', icon: Armchair },
  { label: 'Located in Abuja, Nigeria', icon: MapPin },
]

const premiumFeatures = [
  {
    title: 'Exceptional Cuisine',
    description: 'Enjoy a selection of delicious meals prepared with attention to flavour, presentation and quality.',
    icon: UtensilsCrossed,
  },
  {
    title: 'Elegant Ambience',
    description: 'Relax and enjoy your meal in a thoughtfully designed restaurant environment.',
    icon: Armchair,
  },
  {
    title: 'Memorable Moments',
    description: 'Make everyday meals and special occasions more enjoyable in a welcoming setting.',
    icon: Sparkles,
  },
]

const services = [
  {
    title: 'Fine Dining',
    description: 'Enjoy carefully prepared meals in an elegant and welcoming restaurant setting.',
  },
  {
    title: 'Private Dining',
    description: 'Experience a more personal dining arrangement for intimate gatherings and special occasions.',
  },
  {
    title: 'Corporate Events',
    description: 'Host business lunches, meetings and professional gatherings in a comfortable dining environment.',
  },
  {
    title: 'Special Celebrations',
    description: 'Celebrate birthdays, anniversaries and other memorable occasions with good food and attentive service.',
  },
]

const foodGallery = [
  { name: 'Amala with Gbegiri', image: 'Amala with Gbegiri.jpg' },
  { name: 'Eba with Okro Soup', image: 'Eba with Okro Soup.jpg' },
  { name: 'Spaghetti Bolognese', image: 'Spaghetti Bolognese.jpg' },
  { name: 'Semo with Egusi', image: 'Semo with Egusi.jpg' },
  { name: 'Okoro with Semo', image: 'Okoro with Semo.jpg' },
  { name: 'Jollof Rice and Suya', image: 'Jollof Rice and Suya.jpg' },
  { name: 'Fried Rice and Meat', image: 'food.jpg' },
  { name: 'Meat and Wine', image: 'food1.jpg' },
  { name: 'Chips and Fried Rice', image: 'Fried Rice and Meat.jpg' },
]

function HomePage() {
  const [openService, setOpenService] = useState(0)

  return (
    <div className="ivory-site">
      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <p className="hero-eyebrow">Abuja, Nigeria</p>
            <h1 id="hero-title">
              Aesthetic Dining. Nutritious and Sumptuous Delicacies.
            </h1>
            <p className="hero-intro">
              Discover memorable flavors and gracious hospitality in a refined
              setting curated for Abuja&apos;s most discerning diners.
            </p>
            <a className="menu-button" href="#meals">
              Explore Our Menu
            </a>
          </div>
        </section>

        <section className="trust-bar" aria-label="IVORY CUISINE highlights">
          <div className="trust-grid">
            {trustItems.map(({ label, icon: Icon }) => (
              <div className="trust-item" key={label}>
                <Icon className="trust-icon" size={22} strokeWidth={1.5} aria-hidden="true" />
                <p>{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="culinary-selection" id="meals" aria-labelledby="culinary-heading">
          <div className="culinary-heading">
            <p className="section-eyebrow">OUR CULINARY SELECTION</p>
            <h2 id="culinary-heading">A Taste of Excellence</h2>
            <p className="section-intro">
              Discover carefully prepared dishes inspired by rich flavours and exceptional culinary craftsmanship.
            </p>
          </div>

          <div className="food-gallery">
            {foodGallery.map((dish) => (
              <figure className="gallery-item" key={`${dish.name}-${dish.image}`}>
                <img
                  src={`/images/Foods/${encodeURIComponent(dish.image)}`}
                  alt={dish.name}
                  loading="lazy"
                />
                <figcaption>
                  <span>{dish.name}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="services-section" id="services" aria-labelledby="services-heading">
          <div className="services-heading">
            <p className="section-eyebrow">OUR SERVICES</p>
            <h2 id="services-heading">An Experience Beyond Dining</h2>
            <p className="section-intro">
              From intimate meals to special gatherings, IVORY CUISINE offers thoughtful dining experiences designed around good food, comfort and memorable moments.
            </p>
          </div>

          <div className="services-layout">
            <div className="services-accordion">
              {services.map((service, index) => {
                const isOpen = openService === index

                return (
                  <article className={`service-item${isOpen ? ' is-open' : ''}`} key={service.title}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`service-panel-${index}`}
                        id={`service-button-${index}`}
                        onClick={() => setOpenService(isOpen ? null : index)}
                      >
                        <span>{service.title}</span>
                        <Plus className="service-toggle-icon" size={20} strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </h3>
                    <div
                      className="service-panel"
                      id={`service-panel-${index}`}
                      role="region"
                      aria-labelledby={`service-button-${index}`}
                      hidden={!isOpen}
                    >
                      <p>{service.description}</p>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="services-aside" aria-hidden="true">
              <div className="services-aside-overlay"></div>
              <p>Thoughtful dining,<br />graciously served.</p>
            </div>
          </div>
        </section>

        <section className="premium-features" aria-labelledby="premium-features-heading">
          <div className="premium-features-heading">
            <p className="section-eyebrow">THE IVORY EXPERIENCE</p>
            <h2 id="premium-features-heading">More Than Just a Meal</h2>
            <p className="section-intro">
              Discover a dining experience where carefully prepared meals, an inviting atmosphere and thoughtful hospitality come together.
            </p>
          </div>

          <div className="feature-grid">
            {premiumFeatures.map(({ title, description, icon: Icon }) => (
              <article className="feature-card" key={title}>
                <div className="feature-icon-wrap">
                  <Icon className="feature-icon" size={30} strokeWidth={1.35} aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="restaurant-introduction" id="about" aria-labelledby="restaurant-introduction-heading">
          <div className="restaurant-introduction-grid">
            <figure className="restaurant-introduction-image">
              <img
                src="/images/parts of restaurant/Villa%20Lounge.jpg"
                alt="Elegant dining room at IVORY CUISINE"
                loading="lazy"
              />
            </figure>

            <div className="restaurant-introduction-copy">
              <p className="section-eyebrow">WELCOME TO IVORY CUISINE</p>
              <h2 id="restaurant-introduction-heading">
                A Place Where Great Food Meets Great Atmosphere
              </h2>
              <p>
                At IVORY CUISINE, we believe that dining should be an enjoyable experience from the moment you walk through our doors.
              </p>
              <p>
                Located in Abuja, Nigeria, our restaurant brings together delicious meals, a welcoming atmosphere and a comfortable setting for guests to enjoy good food and meaningful moments.
              </p>
              <p>
                Whether you are joining us for a casual meal, meeting friends or celebrating a special occasion, we look forward to welcoming you.
              </p>
              <a className="restaurant-introduction-button" href="#about">
                Discover Our Restaurant
              </a>
            </div>
          </div>
        </section>

        <section className="reservation-callout" aria-labelledby="reservation-heading">
          <div className="reservation-callout-inner">
            <p className="section-eyebrow">YOUR TABLE AWAITS</p>
            <h2 id="reservation-heading">Make Your Next Dining Experience Special</h2>
            <p className="reservation-intro">
              Whether you are planning a relaxed meal, a gathering with friends or a special celebration, we would love to hear from you.
            </p>
            <div className="reservation-actions">
              <a className="reservation-primary" href="tel:09067247221">
                Call to Make a Reservation
              </a>
              <a className="reservation-secondary" href="mailto:info@ivorycuisine.org">
                Send Us an Email
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

function App() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [pathname, hash])

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <SiteHeader />
            <HomePage />
            <SiteFooter />
          </>
        }
      />
      <Route
        path="/services"
        element={
          <>
            <SiteHeader />
            <ServicesPage />
            <SiteFooter />
          </>
        }
      />
      <Route
        path="/about"
        element={
          <>
            <SiteHeader />
            <AboutPage />
            <SiteFooter />
          </>
        }
      />
      <Route
        path="/contact"
        element={
          <>
            <SiteHeader />
            <ContactPage />
            <SiteFooter />
          </>
        }
      />
      <Route
        path="/meals"
        element={
          <>
            <SiteHeader />
            <MealsPage />
            <SiteFooter />
          </>
        }
      />
    </Routes>
  )
}

export default App
