import MainLayout from '@/Layouts/MainLayout'
import { Link } from '@inertiajs/react'
import B from '../../../public/images/Bienvenue.jpeg'
import { CheckCircle2, Star, ArrowRight, ArrowDown } from 'lucide-react'
import '@/../../resources/css/home.css'

export default function Home() {
    return (
        <MainLayout>

            {/* ===== HERO ===== */}
            <section className="hero">
                <div className="hero-bg" />
                <div className="hero-overlay" />

                <div className="hero-content">
                    <h1 className="hero-title">
                        <em>Votre Satisfaction</em> <br /> Notre Priorité
                    </h1>
                    <p className="hero-subtitle">
                       Un havre de paix où chaque détail est pensé pour sublimer votre séjour. Découvrez l'élégance intemporelle au cœur d'une nature préservée.
                    </p>
                    <div className="hero-actions">
                        <Link href="/suites" className="btn btn-blue">Réservez maintenant</Link>
                        <Link href="/contact" className="btn btn-outline">découvrire nos suites</Link>
                    </div>
                </div>
            </section>

            {/* Barre de réservation */}
            <div className="booking-bar-container">
                <div className="booking-bar">
                    <div className="booking-bar-inner">
                        
                        <div className="booking-field">
                            <div className="booking-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                    <line x1="16" y1="2" x2="16" y2="6"></line>
                                    <line x1="8" y1="2" x2="8" y2="6"></line>
                                    <line x1="3" y1="10" x2="21" y2="10"></line>
                                </svg>
                            </div>
                            <div className="booking-info">
                                <span className="booking-label">Arrivée</span>
                                <span className="booking-value">2026-04-28</span>
                            </div>
                        </div>

                        <div className="booking-field">
                            <div className="booking-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                    <line x1="16" y1="2" x2="16" y2="6"></line>
                                    <line x1="8" y1="2" x2="8" y2="6"></line>
                                    <line x1="3" y1="10" x2="21" y2="10"></line>
                                </svg>
                            </div>
                            <div className="booking-info">
                                <span className="booking-label">Départ</span>
                                <span className="booking-value">2026-04-29</span>
                            </div>
                        </div>

                        <div className="booking-field">
                            <div className="booking-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="9" cy="7" r="4"></circle>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                </svg>
                            </div>
                            <div className="booking-info">
                                <span className="booking-label">Commodités</span>
                                <span className="booking-value">1 Chambre, 1 Adulte, 0 Enfant</span>
                            </div>
                        </div>

                        <div className="booking-action">
                            <button className="booking-btn">Voir Disponibilité</button>
                        </div>

                    </div>
                </div>
            </div>
            
            <section className="home-intro-section">
                <div className="container" style={{ paddingRight: 0 }}>
                    <div className="home-intro-grid">
                        
                       
                        <div className="home-intro-content reveal">
                            <span className="section-label">BIENVENUE AUX SUITES ORIVE</span>
                            <h2 className="section-title" style={{textTransform: 'none', fontSize: '2.8rem', marginTop: '16px'}}>
                                Un séjour pensé<br />pour <em style={{color: '#f7a404'}}>chaque instant</em>
                            </h2>
                            <span className="gold-line left" style={{ marginBottom: '32px' }}></span>

                            <p className="home-intro-text">
                                Bienvenue aux <strong>Suites Orive</strong>, un établissement conçu pour ceux qui refusent 
                                de choisir entre confort et authenticité. Que vous soyez en déplacement 
                                professionnel ou en escapade, chaque détail est pensé pour vous.
                            </p>

                            <ul className="home-intro-features">
                                <li>
                                    <div className="feature-icon-wrapper">
                                        <CheckCircle2 size={24} color="#ffffff" fill="var(--blue)" />
                                    </div>
                                    <div className="feature-text-content">
                                        <strong>Suites & chambres haut de gamme</strong>
                                        <span>Décoration soignée, literie premium, climatisation</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="feature-icon-wrapper">
                                        <CheckCircle2 size={24} color="#ffffff" fill="var(--blue)" />
                                    </div>
                                    <div className="feature-text-content">
                                        <strong>Accueil chaleureux 24h/7</strong>
                                        <span>Une équipe toujours disponible pour vos besoins</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="feature-icon-wrapper">
                                        <CheckCircle2 size={24} color="#ffffff" fill="var(--blue)" />
                                    </div>
                                    <div className="feature-text-content">
                                        <strong>Idéal affaires, tourisme & familles</strong>
                                        <span>Espaces modulables selon votre séjour</span>
                                    </div>
                                </li>
                            </ul>

                            <div className="home-intro-actions">
                                <Link href="/rooms" className="btn btn-outline" style={{color: '#000', borderColor: 'rgba(0,0,0,0.2)'}}>Découvrir nos suites</Link>
                                
                            </div>
                        </div>

                        {/* Right Graphic/Image */}
                        <div className="home-intro-visual reveal">
                            
                        

                            {/* Main Image Container */}
                            <div className="visual-main-image">
                                <img src={B} alt="" />
                            </div>

                            
                        </div>

                    </div>
                </div>
            </section>

            {/* ===== APERÇU SUITES ===== */}
            <section className="suites-preview">
                <div className="container">
                    <div className="suites-header">
                        <h2 className="section-title">Des suites pensées<br /><em>pour le confort absolu</em></h2>
                        <span className="gold-line centered" />
                        <p className="section-sub" style={{ margin: '0 auto', textAlign: 'center' }}>
                            Du charme élégant de nos suites classiques à l'opulence de notre Suite Prestige,
                            chaque espace est un sanctuaire de confort.
                        </p>
                    </div>

                    <div className="suites-grid">
                        {[
                            { cat: 'Suite', name: 'Suite Classique', price: '50 000', img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80' },
                            { cat: 'Suite', name: 'Suite Supérieure', price: '75 000', img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80' },
                            { cat: 'Suite Exclusive', name: 'Suite Prestige', price: '120 000', img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80' },
                        ].map((suite) => (
                            <div key={suite.name} className="suite-card">
                                <div className="suite-card-img" style={{ backgroundImage: `url('${suite.img}')` }} />
                                <div className="suite-card-content">
                                    <span className="suite-card-cat">{suite.cat}</span>
                                    <h3 className="suite-card-name">{suite.name}</h3>
                                    <p className="suite-card-price">À partir de <strong>{suite.price} FCFA</strong> / nuit</p>
                                    <Link href="/suites" className="suite-card-link">Découvrir <span>→</span></Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="suites-cta">
                        <Link href="/suites" className="btn btn-ghost">Voir toutes nos suites →</Link>
                    </div>
                </div>
            </section>

            {/* ===== POURQUOI NOUS CHOISIR ===== */}
            <section className="features">
                <div className="container">
                    <div className="features-layout">
                        <div className="features-image">
                            <video
                                src="/videos/presentation.mp4" 
                                autoPlay
                                loop
                                muted
                                playsInline
                                alt="Suites Orive"
                            />
                        </div>
                        <div>
                            <span className="section-label">L'excellence au quotidien</span>
                            <h2 className="section-title">Pourquoi nous <br /><em>choisir ?</em></h2>
                            <span className="gold-line" />
                            <div className="features-list">
                                {[
                                    { icon: '✦', title: 'Confort Premium', desc: 'Chaque suite est conçue pour offrir une expérience de vie exceptionnelle avec des équipements haut de gamme.' },
                                    { icon: '◈', title: 'Emplacement Idéal', desc: "Situées dans un cadre paisible à Yamoussoukro, nos suites offrent un refuge idéal loin des bruits de la ville, permettant à nos hôtes de profiter pleinement de la sérénité et du confort." },
                                    { icon: '❖', title: 'Service Personnalisé', desc: 'Notre équipe dédiée est disponible pour répondre à tous vos besoins et rendre votre séjour inoubliable.' },
                                    { icon: '❖', title: 'Service Personnalisé', desc: 'Notre équipe dédiée est disponible pour répondre à tous vos besoins et rendre votre séjour inoubliable.' },
                                ].map((item) => (
                                    <div key={item.title} className="feature-item">
                                        <span className="feature-icon">{item.icon}</span>
                                        <div>
                                            <div className="feature-title">{item.title}</div>
                                            <p className="feature-desc">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div style={{ marginTop: '40px' }}>
                                <Link href="/about" className="btn btn-ghost">Notre histoire <span className="btn-arrow">→</span></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== TÉMOIGNAGES ===== */}
            <section className="testimonials">
                <div className="container">
                    <div className="testimonials-header">
                        <span className="section-label">Ils nous font confiance</span>
                        <h2 className="section-title">Paroles de <em>nos hôtes</em></h2>
                        <span className="gold-line centered" />
                    </div>
                    <div className="testimonials-track">
                        {[
                            { text: "Un séjour absolument magique. Chaque détail était d'une perfection rare. Nous reviendrons sans aucun doute.", name: 'Koné M.', avatar: 'https://i.pinimg.com/736x/87/25/02/8725022fc75933069d7cc5c9682dfb57.jpg' },
                            { text: "Suites Orive est un sanctuaire de paix et d'élégance. Le personnel est aux petits soins, les suites sont somptueuses.", name: 'Joseph Kouakou', avatar: 'https://i.pinimg.com/736x/0c/1c/05/0c1c0567e6e4f11105757657919f079f.jpg' },
                            { text: "La Suite Prestige était exceptionnelle. Vue magnifique, lit king-size parfait. Une expérience mémorable.", name: 'Amira K.', avatar: 'https://i.pinimg.com/736x/ee/90/ba/ee90ba08c2e6ead029cf5e84a5d186e7.jpg' },
                        ].map((t) => (
                            <div key={t.name} className="testimonial-card">
                                <div className="testimonial-stars">★★★★★</div>
                                <p className="testimonial-text">"{t.text}"</p>
                                <div className="testimonial-author">
                                    <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                                    <span className="testimonial-name">{t.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== APERÇU GALERIE ===== */}
            <section className="gallery-preview">
                <div className="container">
                    <div className="gallery-header">
                        <div>
                            <h2 className="section-title">Un cadre <em>d'exception</em></h2>
                        </div>
                        <Link href="/galerie" className="btn btn-ghost">Voir tout →</Link>
                    </div>
                    <div className="gallery-grid-home">
                        {[
                            'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=900&q=80',
                            'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80',
                            'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
                            'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
                            'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&q=80',
                        ].map((src, i) => (
                            <div key={i} className="gallery-item">
                                <img src={src} alt={`Galerie ${i + 1}`} />
                                <div className="gallery-item-overlay"><span>+</span></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CTA FINAL ===== */}
            <section className="cta-final">
                <div className="cta-final-bg" />
                <div className="cta-final-content">
                    <span className="section-label" style={{ textAlign: 'center' }}>Votre prochaine escapade</span>
                    <h2 className="section-title">Prêt pour une expérience<br /><em>inoubliable ?</em></h2>
                    <span className="gold-line centered" />
                    <p className="section-sub cta-final-content">
                        Réservez dès maintenant et bénéficiez de nos offres exclusives.
                        Notre équipe se tient à votre disposition pour personnaliser votre séjour.
                    </p>
                    <Link href="/contact" className="btn btn-gold">
                        Réserver ma suite →
                    </Link>
                </div>
            </section>

        </MainLayout>
    )
}