import React from 'react';
import chiefImg from '../../../assets/images/chief_baker.jpg';
import deliveryImg from '../../../assets/images/delivery.jpg';
import './AboutUs.css';

const storyBlocks = [
  {
    title: 'Productos horneados al momento, hechos especialmente para ti',
    description:
      'Cada mañana salimos del horno con panes suaves, capas delicadas y postres que equilibran sabor, textura y presentación. En Panadería Sxmmy cuidamos cada detalle para que cada compra se sienta fresca y especial.',
    image: chiefImg,
    alt: 'Maestro panadero de Panadería Sxmmy',
    imageClass: 'chief-img-wrapper',
    contentClass: '',
  },
  {
    title: 'Delicias recién horneadas, entregadas con el mismo cuidado',
    description:
      'Preparamos tus pedidos con tiempos reales de producción, empaque impecable y una entrega que conserva la frescura. Así, tus celebraciones y pedidos del día llegan con la misma calidad con la que salen de nuestra vitrina.',
    image: deliveryImg,
    alt: 'Entrega de Panadería Sxmmy',
    imageClass: 'delivery-img-wrapper',
    contentClass: 'reverse',
  },
];

const AboutUs = () => {
  return (
    <section className="about-us" id="about">
      <div className="bg-text chief-bg-text" aria-hidden="true">CHEF</div>
      <div className="bg-text delivery-bg-text" aria-hidden="true">ENTREGA</div>

      <div className="container about-container">
        {storyBlocks.map((block, index) => (
          <React.Fragment key={block.title}>
            <article className={`about-block ${block.contentClass}`}>
              <div className={`about-image-wrapper ${block.imageClass} ${index === 0 ? 'slide-in-left' : 'slide-in-right'}`}>
                <img src={block.image} alt={block.alt} className="about-img" />
              </div>
              <div className="about-content fade-in-up delay-1">
                <h2 className="about-title">{block.title}</h2>
                <p className="about-description">{block.description}</p>
                <div className="read-more-wrapper hover-lift">
                  <a href="#contact" className="read-more">Leer más</a>
                  <svg width="56" height="8" viewBox="0 0 56 8" fill="none" xmlns="http://www.w3.org/2000/svg" className="read-more-arrow" aria-hidden="true">
                    <path d="M55.3536 4.35355C55.5488 4.15829 55.5488 3.84171 55.3536 3.64645L52.1716 0.464466C51.9763 0.269204 51.6597 0.269204 51.4645 0.464466C51.2692 0.659728 51.2692 0.976311 51.4645 1.17157L54.2929 4L51.4645 6.82843C51.2692 7.02369 51.2692 7.34027 51.4645 7.53553C51.6597 7.7308 51.9763 7.7308 52.1716 7.53553L55.3536 4.35355ZM0 4.5H55V3.5H0V4.5Z" fill="#6E261F"/>
                  </svg>
                </div>
              </div>
            </article>
            {index === 0 && <div className="about-separator" aria-hidden="true" />}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default AboutUs;
