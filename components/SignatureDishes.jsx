import Picture from './Picture';
import DietMark from './DietMark';
import AddToOrder from './AddToOrder';
import { getItem, shortName } from '@/data/menu';

const DISHES = [
  {
    slug: 'butter-chicken',
    image: 'butter-chicken-bowl',
    alt: 'Butter chicken in a velvety tomato and butter gravy',
    tag: 'Classic',
    description: "Tender chicken in a velvety tomato-butter sauce, Punjab's most iconic dish.",
  },
  {
    slug: 'dal-makhni',
    image: 'dal-makhani',
    alt: 'Dal makhni with a swirl of cream and a knob of butter',
    tag: 'Must try',
    description: 'Black lentils slow-cooked into a rich, creamy, buttery gravy: the soul of Punjabi cooking.',
  },
  {
    slug: 'chicken-biryani',
    image: 'chicken-biryani',
    alt: 'Chicken biryani with raita on the side',
    tag: 'Popular',
    description: 'Aromatic basmati layered with tender chicken, whole spices and saffron, with curry and raita.',
  },
  {
    slug: 'tandoori-chicken',
    image: 'tandoori-chicken',
    alt: 'Tandoori chicken with onion rings, lemon and mint chutney',
    tag: 'Tandoor',
    description: 'Smoky, charred and marinated to perfection in the clay oven.',
  },
  {
    slug: 'chicken-seekh-chatpata',
    image: 'chicken-seekh',
    alt: 'Chicken seekh kebabs with onion rings and lemon',
    tag: 'Tandoor',
    description: 'Juicy spiced minced chicken on skewers, straight from the grill.',
  },
  {
    slug: 'paneer-tikka',
    image: 'paneer-tikka-skewers',
    alt: 'Paneer tikka skewers with peppers and onion',
    tag: 'Veg favourite',
    description: 'Cottage cheese cubes in a rich tandoori marinade, char-grilled.',
  },
  {
    slug: 'malai-chaap',
    image: 'malai-chaap',
    alt: 'Malai soya chaap skewers with a creamy glaze',
    tag: 'Veg favourite',
    description: 'Creamy, melt-in-the-mouth soya chaap in a rich malai marinade.',
  },
];

// Each plate gets its own flat colour, like a run of food posters.
const TONES = ['theme-red', 'theme-sarson', 'theme-paper', 'theme-field'];

const SIZES = '(max-width: 740px) 70vw, (max-width: 1040px) 38vw, 380px';

/**
 * Signature dishes as one long row of plates. On large screens the row is
 * pinned and moves sideways as you scroll (Motion.jsx); everywhere else it is
 * a row you can swipe. Every price adds that dish to the guest's order.
 */
export default function SignatureDishes() {
  return (
    <section className="dishes theme-ink" id="dishes" aria-labelledby="dishes-title" data-hscroll>
      <div className="dishes-pin">
        <div className="container dishes-head">
          <div>
            <p className="script">Chef&apos;s recommendations</p>
            <h2 id="dishes-title" data-split>
              Signature dishes
            </h2>
          </div>
          <p className="dishes-hint mono">Tap a price to add it to your order, then send it to us on WhatsApp.</p>
        </div>

        <ol className="dishes-track" data-hscroll-track>
          {DISHES.map((d, i) => {
            const item = getItem(d.slug);
            return (
              <li key={d.slug} className={`dish-slide ${TONES[i % TONES.length]}`}>
                <span className="dish-index mono" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')} / {String(DISHES.length).padStart(2, '0')}
                </span>
                <div className="dish-media">
                  <Picture name={d.image} alt={d.alt} sizes={SIZES} />
                </div>
                <div className="dish-info">
                  <p className="dish-meta">
                    <DietMark diet={item.diet} size={15} />
                    <span className="dish-tag">{d.tag}</span>
                  </p>
                  <h3>{shortName(item.name)}</h3>
                  <p className="dish-desc">{d.description}</p>
                  <AddToOrder slug={d.slug} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
