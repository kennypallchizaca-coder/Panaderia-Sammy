import { Star } from 'lucide-react';
import prod1Img from '../../../assets/images/prod1.jpg';
import prod2Img from '../../../assets/images/prod2.jpg';
import prod3Img from '../../../assets/images/prod3.jpg';
import './TopProducts.css';

const bestSellers = [
  { id: 1, name: 'Cupcake de vainilla', detail: '(100g/unidad)', rating: 4.0, image: prod1Img },
  { id: 2, name: 'Muffin de chocolate', detail: '(110g/unidad)', rating: 4.0, image: prod2Img },
  { id: 3, name: 'Muffin de crema', detail: '(150g/unidad)', rating: 4.0, image: prod3Img },
  { id: 4, name: 'Pastel de café', detail: '(170g/unidad)', rating: 4.0, image: prod2Img },
  { id: 5, name: 'Cheesecake', detail: '(150g/unidad)', rating: 4.0, image: prod1Img },
];

const TopProducts = () => {
  return (
    <section className="best-sellers" id="categories">
      <div className="container">
        <div className="best-sellers-header fade-in-up">
          <div className="header-left">
            <h2 className="best-sellers-title">Nuestros más vendidos...</h2>
          </div>
          <div className="vertical-line" aria-hidden="true"></div>
          <p className="best-sellers-desc">
            Presentamos con orgullo nuestras creaciones más queridas,
            adoradas por todos. La deliciosa ligereza y dulzura de
            nuestros pasteles te dejará con ganas de más. Explora
            nuestra variada selección de pasteles, panes y otras delicias.
          </p>
        </div>

        <div className="best-sellers-scroll-wrapper fade-in-up delay-2">
          <div className="best-sellers-track">
            {bestSellers.map((product, index) => (
              <article
                key={product.id}
                className={`product-card fade-in-up delay-${(index % 5) + 1}`}
              >
                <div className="product-img-shadow">
                  <div className="product-img-wrapper">
                    <img src={product.image} alt={product.name} className="product-img" />
                  </div>
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-weight">{product.detail}</p>
                </div>
                <div className="product-rating">
                  <div className="rating-icons" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={`star-${star}`} size={16} fill="currentColor" color="#f9bf4e" />
                    ))}
                  </div>
                  <span className="rating-text">Calificación 4.0</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopProducts;
