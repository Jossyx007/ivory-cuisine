import './MealsPage.css'

const meals = [
  {
    name: 'Amala with Gbegiri',
    image: 'Amala with Gbegiri.jpg',
    description: 'Amala served with a rich Gbegiri accompaniment.',
    price: '₦14,000',
  },
  {
    name: 'Eba with Okro Soup',
    image: 'Eba with Okro Soup.jpg',
    description: 'Eba served with Okro soup.',
    price: '₦13,500',
  },
  {
    name: 'Fried Rice and Meat',
    image: 'food.jpg',
    description: 'Fried rice served with meat.',
    price: '₦16,500',
  },
  {
    name: 'Jollof Rice and Suya',
    image: 'Jollof Rice and Suya.jpg',
    description: 'Jollof rice served with suya.',
    price: '₦18,000',
  },
  {
    name: 'Okoro with Semo',
    image: 'Okoro with Semo.jpg',
    description: 'Okoro soup served with Semo.',
    price: '₦15,000',
  },
  {
    name: 'Semo with Egusi',
    image: 'Semo with Egusi.jpg',
    description: 'Semo served with Egusi soup.',
    price: '₦16,000',
  },
  {
    name: 'Spaghetti Bolognese',
    image: 'Spaghetti Bolognese.jpg',
    description: 'Spaghetti served with a Bolognese-style sauce.',
    price: '₦17,500',
  },
  {
    name: 'Meat and Wine',
    image: 'food1.jpg',
    description: 'A carefully presented featured meal.',
    price: '₦12,000',
  },
  {
    name: 'Chips and Fried Rice',
    image: 'Fried Rice and Meat.jpg',
    description: 'A featured meal from our culinary selection.',
    price: '₦11,000',
  },
]

function MealsPage() {
  return (
    <main className="meals-page">
      <section className="meals-hero" aria-labelledby="meals-heading">
        <div className="meals-heading">
          <p className="section-eyebrow">OUR MENU</p>
          <h1 id="meals-heading">Discover Our Culinary Selection</h1>
          <p>
            Explore a selection of delicious meals thoughtfully prepared to make every dining experience enjoyable.
          </p>
        </div>
      </section>

      <section className="meals-grid-section" aria-label="Available meals">
        <div className="meals-grid">
          {meals.map((meal) => (
            <article className="meal-card" key={meal.name}>
              <div className="meal-image">
                <img
                  src={`/images/Foods/${encodeURIComponent(meal.image)}`}
                  alt={meal.name}
                  loading="lazy"
                />
              </div>
              <div className="meal-card-content">
                <h2>{meal.name}</h2>
                <p>{meal.description}</p>
                <div className="meal-card-footer">
                  <span className="meal-price">{meal.price}</span>
                  <a href="tel:09067247221">Ask about this meal</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="meals-contact" aria-label="Meal enquiries">
        <p>For meal enquiries or reservations</p>
        <a href="mailto:info@ivorycuisine.org">info@ivorycuisine.org</a>
      </section>
    </main>
  )
}

export default MealsPage
