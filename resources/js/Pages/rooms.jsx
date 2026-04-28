import MainLayout from '@/Layouts/MainLayout';
import {Link} from "@inertiajs/react";
import "@/../../resources/css/rooms.css";
import { Bed, Bath, Wifi, Leaf, Snowflake, Coffee, Maximize, Tv, Wine, Shirt, Waves, Speaker, Sparkles, Flame, Utensils, Sun, UserCheck, Car, Plane, Phone, MessageCircle, ChevronRight, Share2 } from "lucide-react";

export default function Rooms() {
    return (
        <MainLayout>
            <section className="hero-rooms">
                <div className="page-hero-bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1800&q=80')"}}></div>
                <div className="container page-hero-content">
                    <h1 className="rooms-hero-title">
                        Nos<br/><em>Suites</em>
                    </h1>
                </div>
            </section>

            <section className="rooms-section" aria-label="Liste de nos chambres">
                <div className="container">
                    {/* Intro */}
                    <div className="reveal" style={{maxWidth: '700px', marginBottom: '60px'}}>
                        <span className="section-label">50 hébergements d'exception</span>
                        <h2 className="section-title">Votre refuge<br/><em>sur mesure</em></h2>
                        <span className="gold-line left"></span>
                        <p className="section-sub" style={{marginTop: '16px'}}>
                            Chaque chambre est une invitation à la sérénité. Décorée avec soin par nos architectes
                            d'intérieur, chaque espace conjugue confort contemporain et caractère intemporel.
                        </p>
                    </div>

                    {/* Filtres */}
                    <div className="rooms-filter reveal">
                        <button className="filter-btn active" data-filter="all">Tous</button>
                        <button className="filter-btn" data-filter="classique">Classique</button>
                        <button className="filter-btn" data-filter="deluxe">Deluxe</button>
                        <button className="filter-btn" data-filter="suite">Suites</button>
                        <button className="filter-btn" data-filter="prestige">Prestige</button>
                    </div>

                    {/* Liste des chambres */}
                    <div className="rooms-list-premium">

                        {/* Chambre 1 : Classique Élégance */}
                        <article className="premium-room-card reveal" data-category="classique">
                            <div className="prc-image-wrapper">
                                <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000&q=80" alt="Chambre Classique Élégance" loading="lazy" />
                                <div className="prc-badge">Populaire</div>
                            </div>
                            <div className="prc-content">
                                <div className="prc-header">
                                    <h3 className="prc-title">Classique Élégance</h3>
                                    <div className="prc-price-box">
                                        <span className="prc-price">118 000 <small>FCFA</small></span>
                                        <span className="prc-period">/ Nuitée</span>
                                    </div>
                                </div>
                                <p className="prc-description">
                                    Notre chambre d'entrée de gamme — qui n'a pourtant rien de commun. 32 m²
                                    de raffinement absolu, vue sur les jardins paysagés ou la cour intérieure.
                                </p>
                                <div className="prc-amenities-grid">
                                    <div className="prc-amenity"><Bed size={18}/> 1 Lit King-size</div>
                                    <div className="prc-amenity"><Wifi size={18}/> Wi-Fi Premium</div>
                                    <div className="prc-amenity"><Tv size={18}/> Télévision</div>
                                    <div className="prc-amenity"><Coffee size={18}/> Nespresso</div>
                                </div>
                                <div className="prc-footer">
                                    <div className="prc-contacts">
                                        <a href="#" className="prc-contact-link"><Phone size={16}/> Tél.</a>
                                        <span className="prc-divider">•</span>
                                        <a href="#" className="prc-contact-link"><MessageCircle size={16}/> WhatsApp</a>
                                    </div>
                                    <div className="prc-actions">
                                        <button className="prc-share-btn" title="Partager"><Share2 size={18}/></button>
                                        <Link href="/contact" className="prc-book-btn">Découvrir <ChevronRight size={18} style={{marginLeft: '4px', position: 'relative', top: '1px'}}/></Link>
                                    </div>
                                </div>
                            </div>
                        </article>

                        {/* Chambre 2 : Deluxe Panorama */}
                        <article className="premium-room-card reveal" data-category="deluxe">
                            <div className="prc-image-wrapper">
                                <img src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1000&q=80" alt="Chambre Deluxe Panorama" loading="lazy" />
                            </div>
                            <div className="prc-content">
                                <div className="prc-header">
                                    <h3 className="prc-title">Deluxe Panorama</h3>
                                    <div className="prc-price-box">
                                        <span className="prc-price">184 000 <small>FCFA</small></span>
                                        <span className="prc-period">/ Nuitée</span>
                                    </div>
                                </div>
                                <p className="prc-description">
                                    42 m² ouverts sur un balcon privatif avec vue dégagée sur le parc centenaire.
                                    L'espace salon séparé offre un confort accru et une routine bien-être prolongée.
                                </p>
                                <div className="prc-amenities-grid">
                                    <div className="prc-amenity"><Bed size={18}/> 1 Lit King-size</div>
                                    <div className="prc-amenity"><Maximize size={18}/> Balcon privatif</div>
                                    <div className="prc-amenity"><Tv size={18}/> TV 65''</div>
                                    <div className="prc-amenity"><Wine size={18}/> Minibar premium</div>
                                </div>
                                <div className="prc-footer">
                                    <div className="prc-contacts">
                                        <a href="#" className="prc-contact-link"><Phone size={16}/> Tél.</a>
                                        <span className="prc-divider">•</span>
                                        <a href="#" className="prc-contact-link"><MessageCircle size={16}/> WhatsApp</a>
                                    </div>
                                    <div className="prc-actions">
                                        <button className="prc-share-btn" title="Partager"><Share2 size={18}/></button>
                                        <Link href="/contact" className="prc-book-btn">Découvrir <ChevronRight size={18} style={{marginLeft: '4px', position: 'relative', top: '1px'}}/></Link>
                                    </div>
                                </div>
                            </div>
                        </article>

                        {/* Chambre 3 : Suite Junior */}
                        <article className="premium-room-card reveal" data-category="suite">
                            <div className="prc-image-wrapper">
                                <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1000&q=80" alt="Suite Junior" loading="lazy" />
                                <div className="prc-badge">Coups de cœur</div>
                            </div>
                            <div className="prc-content">
                                <div className="prc-header">
                                    <h3 className="prc-title">Suite Junior</h3>
                                    <div className="prc-price-box">
                                        <span className="prc-price">249 000 <small>FCFA</small></span>
                                        <span className="prc-period">/ Nuitée</span>
                                    </div>
                                </div>
                                <p className="prc-description">
                                    La porte d'entrée vers le monde des Suites Orive. 58 m² articulés autour d'un
                                    salon lumineux. La terrasse privative et le jacuzzi en font un nid d'exception.
                                </p>
                                <div className="prc-amenities-grid">
                                    <div className="prc-amenity"><Bed size={18}/> Super King-size</div>
                                    <div className="prc-amenity"><Waves size={18}/> Jacuzzi extérieur</div>
                                    <div className="prc-amenity"><Sun size={18}/> Terrasse privée</div>
                                    <div className="prc-amenity"><Speaker size={18}/> Système Bose</div>
                                </div>
                                <div className="prc-footer">
                                    <div className="prc-contacts">
                                        <a href="#" className="prc-contact-link"><Phone size={16}/> Tél.</a>
                                        <span className="prc-divider">•</span>
                                        <a href="#" className="prc-contact-link"><MessageCircle size={16}/> WhatsApp</a>
                                    </div>
                                    <div className="prc-actions">
                                        <button className="prc-share-btn" title="Partager"><Share2 size={18}/></button>
                                        <Link href="/contact" className="prc-book-btn">Découvrir <ChevronRight size={18} style={{marginLeft: '4px', position: 'relative', top: '1px'}}/></Link>
                                    </div>
                                </div>
                            </div>
                        </article>

                        {/* Chambre 4 : Suite Royale */}
                        <article className="premium-room-card reveal" data-category="suite">
                            <div className="prc-image-wrapper">
                                <img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1000&q=80" alt="Suite Royale" loading="lazy" />
                            </div>
                            <div className="prc-content">
                                <div className="prc-header">
                                    <h3 className="prc-title">Suite Royale</h3>
                                    <div className="prc-price-box">
                                        <span className="prc-price">426 000 <small>FCFA</small></span>
                                        <span className="prc-period">/ Nuitée</span>
                                    </div>
                                </div>
                                <p className="prc-description">
                                    85 m² d'opulence au sein des étages nobles. Plafonds luxueux,
                                    salle à manger privée pour 6 couverts, et terrasse panoramique de 40 m².
                                </p>
                                <div className="prc-amenities-grid">
                                    <div className="prc-amenity"><Flame size={18}/> Décor chaleureux</div>
                                    <div className="prc-amenity"><Utensils size={18}/> Salle à manger privée</div>
                                    <div className="prc-amenity"><Sun size={18}/> Terrasse 40 m²</div>
                                    <div className="prc-amenity"><UserCheck size={18}/> Butler dédié</div>
                                </div>
                                <div className="prc-footer">
                                    <div className="prc-contacts">
                                        <a href="#" className="prc-contact-link"><Phone size={16}/> Tél.</a>
                                        <span className="prc-divider">•</span>
                                        <a href="#" className="prc-contact-link"><MessageCircle size={16}/> WhatsApp</a>
                                    </div>
                                    <div className="prc-actions">
                                        <button className="prc-share-btn" title="Partager"><Share2 size={18}/></button>
                                        <Link href="/contact" className="prc-book-btn">Découvrir <ChevronRight size={18} style={{marginLeft: '4px', position: 'relative', top: '1px'}}/></Link>
                                    </div>
                                </div>
                            </div>
                        </article>

                        {/* Chambre 5 : Suite Présidentielle */}
                        <article className="premium-room-card reveal" data-category="prestige">
                            <div className="prc-image-wrapper">
                                <img src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1000&q=80" alt="Suite Présidentielle" loading="lazy" />
                                <div className="prc-badge">Ultimate Luxury</div>
                            </div>
                            <div className="prc-content">
                                <div className="prc-header">
                                    <h3 className="prc-title">Suite Présidentielle</h3>
                                    <div className="prc-price-box">
                                        <span className="prc-price">1 574 000 <small>FCFA</small></span>
                                        <span className="prc-period">/ Nuitée</span>
                                    </div>
                                </div>
                                <p className="prc-description">
                                    L'apogée du luxe. 220 m² entiers au dernier étage, avec accès privatif
                                    par ascenseur. Deux chambres, spa complet, et une immense terrasse spectaculaire.
                                </p>
                                <div className="prc-amenities-grid">
                                    <div className="prc-amenity"><Sparkles size={18}/> Spa complet privatif</div>
                                    <div className="prc-amenity"><Utensils size={18}/> Chef en chambre</div>
                                    <div className="prc-amenity"><Car size={18}/> Voiture de prestige</div>
                                    <div className="prc-amenity"><Plane size={18}/> Transfert aéroport</div>
                                </div>
                                <div className="prc-footer">
                                    <div className="prc-contacts">
                                        <a href="#" className="prc-contact-link"><Phone size={16}/> Tél.</a>
                                        <span className="prc-divider">•</span>
                                        <a href="#" className="prc-contact-link"><MessageCircle size={16}/> WhatsApp</a>
                                    </div>
                                    <div className="prc-actions">
                                        <button className="prc-share-btn" title="Partager"><Share2 size={18}/></button>
                                        <Link href="/contact" className="prc-book-btn">Découvrir <ChevronRight size={18} style={{marginLeft: '4px', position: 'relative', top: '1px'}}/></Link>
                                    </div>
                                </div>
                            </div>
                        </article>

                    </div>
                </div>
            </section>

            {/* SERVICES INCLUS */}
            <section style={{padding: '80px 0', background: '#f8fafc'}}>
                <div className="container">
                    <div className="reveal" style={{textAlign: 'center', marginBottom: '56px'}}>
                        <span className="section-label">Inclus dans chaque séjour</span>
                        <h2 className="section-title">Les <em>petits plus</em> Suites Orive</h2>
                        <span className="gold-line centered"></span>
                    </div>
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px'}} className="reveal">
                        <div style={{background: '#ffffff', padding: '36px 28px', textAlign: 'center', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)'}}>
                            <div style={{color: 'var(--blue)', display: 'flex', justifyContent: 'center', marginBottom: '12px'}}><Coffee size={36}/></div>
                            <h4 style={{fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600, color: '#000000', marginBottom: '8px'}}>Petit-déjeuner Gourmet</h4>
                            <p style={{fontSize: '0.85rem', color: 'rgba(0,0,0,0.6)'}}>Buffet élaboré et service en chambre jusqu'à 11h30</p>
                        </div>
                        <div style={{background: '#ffffff', padding: '36px 28px', textAlign: 'center', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)'}}>
                            <div style={{color: 'var(--blue)', display: 'flex', justifyContent: 'center', marginBottom: '12px'}}><Car size={36}/></div>
                            <h4 style={{fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600, color: '#000000', marginBottom: '8px'}}>Parking Sécurisé</h4>
                            <p style={{fontSize: '0.85rem', color: 'rgba(0,0,0,0.6)'}}>Parking couvert avec bornes de recharge électrique</p>
                        </div>
                        <div style={{background: '#ffffff', padding: '36px 28px', textAlign: 'center', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)'}}>
                            <div style={{color: 'var(--blue)', display: 'flex', justifyContent: 'center', marginBottom: '12px'}}><Wifi size={36}/></div>
                            <h4 style={{fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600, color: '#000000', marginBottom: '8px'}}>Wi-Fi Fibre</h4>
                            <p style={{fontSize: '0.85rem', color: 'rgba(0,0,0,0.6)'}}>Connexion très haut débit dans tout l'établissement</p>
                        </div>
                        <div style={{background: '#ffffff', padding: '36px 28px', textAlign: 'center', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)'}}>
                            <div style={{color: 'var(--blue)', display: 'flex', justifyContent: 'center', marginBottom: '12px'}}><Waves size={36}/></div>
                            <h4 style={{fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600, color: '#000000', marginBottom: '8px'}}>Piscine & Spa</h4>
                            <p style={{fontSize: '0.85rem', color: 'rgba(0,0,0,0.6)'}}>Accès à la piscine extérieure et à l'espace wellness</p>
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    )
}


