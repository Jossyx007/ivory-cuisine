import './AboutPage.css'

function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-page-hero" aria-labelledby="about-page-heading">
        <div className="about-page-heading">
          <p className="section-eyebrow">WELCOME TO IVORY CUISINE</p>
          <h1 id="about-page-heading">About IVORY CUISINE</h1>
          <p>
            IVORY CUISINE is a restaurant in Abuja, Nigeria, focused on good food and an enjoyable dining atmosphere.
          </p>
        </div>
      </section>

      <section className="approach-section" aria-labelledby="approach-heading">
        <div className="approach-grid">
          <figure className="approach-image">
            <img
              src="/images/parts of restaurant/Villa%20Lounge.jpg"
              alt="Elegant dining room at IVORY CUISINE"
              loading="lazy"
            />
          </figure>

          <div className="approach-copy">
            <p className="section-eyebrow">OUR APPROACH</p>
            <h2 id="approach-heading">Food, Hospitality and Comfort</h2>
            <p>
              At IVORY CUISINE, our approach brings good food, attentive hospitality and a comfortable setting together for every guest.
            </p>
            <p>
              We aim to make each visit feel welcoming, whether guests come for an individual meal, time with friends or a carefully arranged occasion.
            </p>
          </div>
        </div>
      </section>

      <section className="dining-experience-section" aria-labelledby="dining-experience-heading">
        <div className="dining-experience-heading">
          <p className="section-eyebrow">THE DINING EXPERIENCE</p>
          <h2 id="dining-experience-heading">A Setting for Every Occasion</h2>
          <p>
            The dining atmosphere at IVORY CUISINE is suitable for relaxed individual visits, private dining and special occasions.
          </p>
        </div>

        <div className="dining-experience-gallery">
          <figure>
            <img
              src="/images/parts of restaurant/Presidential.jpg"
              alt="Private dining arrangement"
              loading="lazy"
            />
          </figure>
          <figure>
            <img
              src="/images/parts of restaurant/Family%20Place.jpg"
              alt="Warm restaurant dining setting"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      <section className="about-reservation" aria-labelledby="about-reservation-heading">
        <div className="about-reservation-inner">
          <p className="section-eyebrow">PLAN YOUR VISIT</p>
          <h2 id="about-reservation-heading">Experience IVORY CUISINE</h2>
          <p>For reservations or dining enquiries, please contact us directly.</p>
          <div className="about-reservation-actions">
            <a className="about-reservation-primary" href="tel:09067247221">
              Call 09067247221
            </a>
            <a className="about-reservation-secondary" href="mailto:info@ivorycuisine.org">
              info@ivorycuisine.org
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AboutPage
