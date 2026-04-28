import MainLayout from '@/Layouts/MainLayout';
import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';
import "@/../../resources/css/gallery.css";

const galleryImages = [
    { id: 1, src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80", full: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1400&q=90", category: "chambres", caption: "Chambre Classique Élégance" },
    { id: 2, src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=700&q=80", full: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1400&q=90", category: "spa", caption: "Espace Spa" },
    { id: 3, src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80", full: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=90", category: "restaurant", caption: "Restaurant Gastronomique" },
    { id: 4, src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=80", full: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1400&q=90", category: "spa", caption: "Piscine Panoramique" },
    { id: 5, src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&q=80", full: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1400&q=90", category: "chambres", caption: "Suite Junior" },
    { id: 6, src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=700&q=80", full: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1400&q=90", category: "jardins", caption: "Jardins du Domaine" },
    { id: 7, src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80", full: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1400&q=90", category: "architecture", caption: "Façade du Manoir" },
    { id: 8, src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=700&q=80", full: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1400&q=90", category: "chambres", caption: "Chambre Deluxe Panorama" },
    { id: 9, src: "https://images.unsplash.com/photo-1554679665-f5537f187268?w=700&q=80", full: "https://images.unsplash.com/photo-1554679665-f5537f187268?w=1400&q=90", category: "restaurant", caption: "Bar Lounge" },
    { id: 10, src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80", full: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1400&q=90", category: "architecture", caption: "Grand Hall" },
    { id: 11, src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=700&q=80", full: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1400&q=90", category: "spa", caption: "Salle de Massages" },
    { id: 12, src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=700&q=80", full: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1400&q=90", category: "chambres", caption: "Suite Royale" }
];

export default function Gallery() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const filteredImages = galleryImages.filter(img => activeCategory === "all" || img.category === activeCategory);

    const openLightbox = (index) => {
        setLightboxIndex(index);
    };

    const closeLightbox = () => {
        setLightboxIndex(null);
    };

    const nextImage = (e) => {
        e.stopPropagation();
        setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
    };

    const prevImage = (e) => {
        e.stopPropagation();
        setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
    };

    return (
        <MainLayout>
            <section className="hero-gallery">
                <div className="container page-hero-content">
                    <h1 className="gallery-hero-title">
                        Notre<br/><em>Galerie</em>
                    </h1>
                </div>
            </section>

            <section className="gallery-section" aria-label="Galerie photos de l'hôtel">
                <div className="container">
                    <div className="reveal" style={{marginBottom: '48px', textAlign: 'center'}}>
                        <span className="section-label">Galerie</span>
                        <h2 className="section-title">Chaque image<br/><em>raconte une histoire</em></h2>
                        <span className="gold-line centered"></span>
                    </div>

                    {/* Filtres */}
                    <div className="gallery-cats reveal">
                        <button className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`} onClick={() => setActiveCategory('all')}>Tout voir</button>
                        <button className={`filter-btn ${activeCategory === 'chambres' ? 'active' : ''}`} onClick={() => setActiveCategory('chambres')}>Chambres</button>
                        <button className={`filter-btn ${activeCategory === 'restaurant' ? 'active' : ''}`} onClick={() => setActiveCategory('restaurant')}>Restaurant</button>
                        <button className={`filter-btn ${activeCategory === 'spa' ? 'active' : ''}`} onClick={() => setActiveCategory('spa')}>Spa & Piscine</button>
                        <button className={`filter-btn ${activeCategory === 'jardins' ? 'active' : ''}`} onClick={() => setActiveCategory('jardins')}>Jardins</button>
                        <button className={`filter-btn ${activeCategory === 'architecture' ? 'active' : ''}`} onClick={() => setActiveCategory('architecture')}>Architecture</button>
                    </div>

                    {/* Grille galerie */}
                    <div className="gallery-full-grid">
                        {filteredImages.map((img, index) => (
                            <div 
                                key={img.id} 
                                className="gallery-full-item reveal" 
                                onClick={() => openLightbox(index)}
                            >
                                <img src={img.src} alt={img.caption} loading="lazy" />
                                <div className="gallery-full-overlay">
                                    <span className="zoom-icon"><ZoomIn size={32}/></span>
                                    <span className="img-caption">{img.caption}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{padding: '100px 0', background: '#f8fafc', textAlign: 'center'}}>
                <div className="container reveal">
                    <span className="section-label">Vivez l'expérience</span>
                    <h2 className="section-title" style={{maxWidth: '600px', margin: '0 auto 20px'}}>
                        Ces images ne sont<br/><em>qu'un avant-goût</em>
                    </h2>
                    <span className="gold-line centered"></span>
                    <p className="section-sub" style={{margin: '20px auto 36px', maxWidth: '600px'}}>
                        Aucune photo ne peut capturer la magie d'un séjour aux Suites Orive.
                        Venez la vivre vous-même.
                    </p>
                    <Link href="/contact" className="btn btn-blue">
                        Réserver mon séjour <span className="btn-arrow">→</span>
                    </Link>
                </div>
            </section>

            {/* LIGHTBOX */}
            {lightboxIndex !== null && (
                <div className="lightbox-overlay" onClick={closeLightbox}>
                    <button className="lightbox-close" onClick={closeLightbox}><X size={40}/></button>
                    <button className="lightbox-nav lightbox-prev" onClick={prevImage}><ChevronLeft size={64}/></button>
                    <img 
                        src={filteredImages[lightboxIndex].full} 
                        alt={filteredImages[lightboxIndex].caption} 
                        className="lightbox-image" 
                        onClick={(e) => e.stopPropagation()} 
                    />
                    <div className="lightbox-caption">{filteredImages[lightboxIndex].caption}</div>
                    <button className="lightbox-nav lightbox-next" onClick={nextImage}><ChevronRight size={64}/></button>
                </div>
            )}
        </MainLayout>
    );
}
