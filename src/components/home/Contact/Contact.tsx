import { Phone, Mail, MapPin } from 'lucide-react';
import heroCakeImg from '../../../assets/images/hero_cake.jpg';
import prod1Img from '../../../assets/images/prod1.jpg';
import prod2Img from '../../../assets/images/prod2.jpg';
import prod3Img from '../../../assets/images/prod3.jpg';
import './Contact.css';

const collectionItems = [
  { id: 'col-1', img: prod1Img },
  { id: 'col-2', img: prod2Img },
  { id: 'col-3', img: prod3Img },
  { id: 'col-4', img: heroCakeImg },
  { id: 'col-5', img: prod2Img },
  { id: 'col-6', img: prod3Img },
];

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="container contact-container">
        <div className="contact-header-wrapper fade-in-up">
          <div className="contact-separator-line" aria-hidden="true" />
          <h2 className="contact-title">Para pedidos especiales contáctanos</h2>
          <div className="contact-separator-line" aria-hidden="true" />
        </div>

        <div className="contact-details">
          <a className="contact-item fade-in-up delay-1" href="tel:+593987654321">
            <div className="contact-icon-wrapper">
              <div className="contact-icon">
                <Phone size={18} />
              </div>
            </div>
            <span className="contact-info">+593 98 765 4321</span>
          </a>

          <a className="contact-item fade-in-up delay-2" href="mailto:pedidos@panaderiasammy.ec">
            <div className="contact-icon-wrapper">
              <div className="contact-icon">
                <Mail size={18} />
              </div>
            </div>
            <span className="contact-info">pedidos@panaderiasammy.ec</span>
          </a>

          <div className="contact-item fade-in-up delay-3">
            <div className="contact-icon-wrapper">
              <div className="contact-icon">
                <MapPin size={18} />
              </div>
            </div>
            <span className="contact-info">735 Av. Don Bosco, Cuenca, Azuay</span>
          </div>
        </div>

        <p className="contact-note fade-in-up delay-4">
          Los pedidos especiales deben solicitarse con al menos 72 horas de anticipación para cuidar cada detalle del diseño, producción y entrega.
        </p>

        <div className="latest-collection-section fade-in-up delay-5">
          <h3 className="collection-header">¡Nuestra última colección!</h3>

          <div className="collection-track-container">
            <div className="collection-sidebar">
              <span className="sidebar-text">BREADS</span>
            </div>

            <div className="collection-gallery">
              {collectionItems.map((item, idx) => (
                <div key={item.id} className={`gallery-item fade-in-scale delay-${idx + 1}`}>
                  <div className="gallery-img-wrapper">
                    <img src={item.img} alt="Colección de panadería" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
