import MainLayout from '@/Layouts/MainLayout';
import "@/../../resources/css/contact.css";

export default function Contact() {
    return (
        <MainLayout>
            <section className="hero-contact">
                <div className="container page-hero-content">
                    <h1 className="contact-hero-title">
                        Contactez<br/><em>Nous</em>
                    </h1>
                </div>
            </section>

            <section className="contact-section">
                <div className="container">
                    <div className="contact-card reveal">
                        
                        {/* Image de gauche */}
                        <div className="contact-card-image">
                            <img 
                                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80" 
                                alt="Réception" 
                            />
                        </div>

                        {/* Contenu de droite */}
                        <div className="contact-card-content">
                            <h2 className="contact-h2">Informations</h2>
                            <ul className="contact-info-lines">
                                <li>Adresse : Yamoussoukro, Corridor Sud</li>
                                <li>Téléphone : +225 2730610871</li>
                                <li>Email : info@bungalowshotel.net</li>
                            </ul>

                            <h2 className="contact-h2" style={{marginTop: '48px'}}>Discutons ensemble</h2>
                            <form className="contact-minimal-form" onSubmit={(e) => e.preventDefault()}>
                                <div className="form-group">
                                    <label htmlFor="name">Votre nom</label>
                                    <input type="text" id="name" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Votre e-mail</label>
                                    <input type="email" id="email" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="subject">Objet</label>
                                    <input type="text" id="subject" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="message">Votre message (facultatif)</label>
                                    <textarea id="message" rows="4"></textarea>
                                </div>
                                <button type="submit" className="btn btn-blue submit-btn" style={{marginTop: '8px'}}>
                                    Envoyer
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </section>

            <section className="map-section reveal">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15814.776101183204!2d-5.28189855!3d6.82283995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNDknMjIuMiJOIDXCsDE2JzU0LjgiVw!5e0!3m2!1sfr!2sci!4v1620000000000!5m2!1sfr!2sci" 
                    width="100%" 
                    height="450" 
                    style={{border: 0}} 
                    allowFullScreen="" 
                    loading="lazy" 
                    title="Carte de localisation"
                ></iframe>
            </section>
        </MainLayout>
    );
}
