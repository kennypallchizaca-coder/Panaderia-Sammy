import heroCakeImg from '../../../assets/images/pastel-chocolate.png';
import prod1Img from '../../../assets/images/prod1.jpg';
import prod2Img from '../../../assets/images/prod2.jpg';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg-ellipse" aria-hidden="true"></div>

      <div className="container hero-container">
        <div className="hero-text-block">
          <h1 className="hero-title fade-in-up">
            Llevando felicidad
            <br />
            en cada rebanada
          </h1>
          <p className="hero-description fade-in-up delay-1">
            Contáctanos para hacer un pedido o preguntar por nuestras opciones de menú. 
            Nos encantaría ayudarte a crear una experiencia dulce inolvidable.
          </p>
          <div className="hero-actions fade-in-up delay-2">
            <a className="btn-hero-primary hover-lift" href="#contact">Pedir ahora</a>
            <a className="btn-hero-secondary hover-lift" href="#categories">Ver el menú</a>
          </div>
        </div>

        <div className="hero-image-block fade-in-scale delay-3">
          <div className="hero-image-stage">
            <div className="hero-image-blob" aria-hidden="true"></div>
            <img
              src={heroCakeImg}
              alt="Pastel de chocolate artesanal de Panadería Sammy"
              className="cake-img"
            />
            <div className="hero-image-frame fade-in-scale delay-4">
              <div className="frame-item">
                <img src={prod1Img} alt="" aria-hidden="true" />
              </div>
              <div className="frame-item">
                <img src={prod2Img} alt="" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default Hero;
