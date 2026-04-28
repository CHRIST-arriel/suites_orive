import MainLayout from '@/Layouts/MainLayout';
import {Link} from '@inertiajs/react'
import '@/../../resources/css/about.css'
import { Star, ShieldCheck, Hotel } from "lucide-react";

export default function About() {
    return (
        <MainLayout>
            <section className="hero-about" > 
                <div className="page-hero-bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1800&q=80')"}}></div>
                <div className="container page-hero-content">
                    <h1 className="about-hero-title">
                    L'histoire<br/><em>des Suites Orive</em>
                    </h1>
                </div>
            </section>
            <section className="about-story">
                <div className="container">
                    <div className="about-story-layout">
          
                    <div className="about-story-images reveal-left">
                    <img
                        className="about-img-1"
                        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
                        alt="Façade historique de l'hôtel"
                        loading="lazy"
                    />
                    <img
                        className="about-img-2"
                        src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80"
                        alt="Piscine à débordement"
                        loading="lazy"
                    />
                    <div className="about-img-accent" aria-hidden="true">2022</div>
                    </div>

                    <div className="reveal-right">
                    <span className="section-label">Notre Histoire</span>
                    <h2 className="section-title">
                    Un héritage<br/><em>de passion</em>
                    </h2>
                    <span className="gold-line left"></span>
                    <div className="about-text" style={{marginTop: '28px'}}>
                    <p style={{fontSize: '0.95rem', color: 'rgba(0,0,0,0.6)', lineHeight: '1.9', marginBottom: '20px'}}>
                        Fondé en 2022 sur les vestiges d’une demeure historique au cœur de Yamoussoukro, 
                        les Suites Orive sont nées d’une vision simple mais ambitieuse : offrir à nos hôtes 
                        un espace où le temps s’arrête, où le luxe se vit avec naturel et sincérité.
                    </p>
                    <p style={{fontSize: '0.95rem', color: 'rgba(0,0,0,0.6)', lineHeight: '1.9', marginBottom: '20px'}}>
                        Au fil des années, nous avons préservé l’âme de ce lieu d’exception tout en l’enrichissant 
                        des meilleures pratiques de l’hôtellerie internationale. Les matériaux nobles, les boiseries 
                        artisanales et les jardins tropicaux se marient harmonieusement avec des équipements modernes d’exception.
                    </p>
                    <p style={{fontSize: '0.95rem', color: 'rgba(0,0,0,0.6)', lineHeight: '1.9', marginBottom: '32px'}}>
                        Aujourd’hui, les Suites Orive s’affirment comme une référence de l’hospitalité ivoirienne, récompensées par 
                        plusieurs distinctions internationales et membres des grandes associations hôtelières mondiales.
                    </p>
                    <Link href="/contact" className="btn btn-ghost">Séjournez chez nous <span className="btn-arrow">→</span></Link>
                    </div>
                </div>
                </div>
            </div>
            </section>
            
            <section className="about-values">
                <div className="container">
                    <div className="reveal" >
                    <span className="section-label">Ce qui nous guide</span>
                    <h2 className="section-title">Nos <em>valeurs fondatrices</em></h2> 
                    <span className="gold-line centered"></span>
                </div>
            
                <div className="values-grid">
                <div className="value-card reveal" data-delay="1">
                  <div className="value-num"><Star size={40}/></div>
                  <h3 className="value-title">Excellence du service</h3>
                  <p className="value-text">
                    Nous ne nous contentons jamais du "suffisant". Chaque geste, chaque détail,
                    chaque interaction vise l'excellence absolue. C'est notre engagement permanent
                    envers nos hôtes et notre équipe.
                  </p>
                </div>
                    <div className="value-card reveal" data-delay="2">
                        <div className="value-num"><ShieldCheck size={40}/></div>
                        <h3 className="value-title">Confiance & sécurité</h3>
                        <p className="value-text">
                            La sécurité de nos hôtes est notre priorité absolue. Des protocoles stricts,
                            un personnel formé et un environnement contrôlé garantissent
                            tranquillité d'esprit et sérénité à chaque instant.
                        </p>
                    </div>
                    <div className="value-card reveal" data-delay="3">
                        <div className="value-num"><Hotel size={40}/></div>
                        <h3 className="value-title">Confort & expérience</h3>
                        <p className="value-text">
                            Chaque suite est conçue comme un cocon privé. Un design réfléchi,
                            des matériaux nobles et des attentions sur mesure créent un
                            environnement où chaque moment devient une expérience mémorable.
                        </p>
                    </div>
                </div>
                </div>
            </section >
            <section style={{padding: '80px 0', background: '#f8fafc', textAlign: 'center'}}>
      <div className="container reveal">
        <span className="section-label">Vivez l'expérience</span>
        <h2 className="section-title" style={{maxWidth: '600px', margin: '0 auto 24px'}}>
          Faites partie de <br/> <em>notre histoire</em>
        </h2>
        <span className="gold-line centered"></span>
        <div style={{marginTop: '36px', display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap'}}>
          <Link href="/suites" className="btn btn-blue">Voir nos chambres <span className="btn-arrow">→</span></Link>
          <Link href="/contact" className="btn btn-ghost">Nous contacter</Link>
        </div>
      </div>
    </section>
</MainLayout>
    )
}