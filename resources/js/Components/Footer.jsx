import { Link } from '@inertiajs/react'

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const currentYear = new Date().getFullYear()

    return (
        <footer className="relative bg-[#03508a] border-t border-[#f7a404]/30 overflow-hidden">
            {/* Effet de fond subtil */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#f7a404]/5 via-transparent to-transparent pointer-events-none" />
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#f7a404]/10 rounded-full blur-3xl" />

            <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-8">
                {/* Grille principale responsive */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {/* Bloc Brand */}
                    <div className="space-y-4">
                        <h2 className="text-[#f7a404] text-2xl lg:text-3xl uppercase tracking-[0.2em] font-serif">
                            Suites Orive
                        </h2>
                        <div className="w-12 h-[2px] bg-[#f7a404]/50" />
                        <p className="text-white/60 text-sm leading-relaxed">
                            Une expérience d'hébergement unique, alliant confort et élégance au cœur d'Abidjan.
                        </p>
                        <div className="flex gap-4 pt-2">
                            {['ins', 'fb', 'tw'].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="group w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:border-[#f7a404] hover:bg-[#f7a404]/10 transition-all duration-300"
                                    aria-label={social}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {social === 'fb' && (
                                        <svg className="w-4 h-4 group-hover:text-[#f7a404] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                                        </svg>
                                    )}
                                    {social === 'ins' && (
                                        <svg className="w-4 h-4 group-hover:text-[#f7a404] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                            <circle cx="12" cy="12" r="5" />
                                            <line x1="17" y1="7" x2="17.01" y2="7" />
                                        </svg>
                                    )}
                                    {social === 'tw' && (
                                        <svg className="w-4 h-4 group-hover:text-[#f7a404] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                                        </svg>
                                    )}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation rapide */}
                    <div>
                        <h3 className="text-white text-sm uppercase tracking-[0.2em] font-semibold mb-6">
                            Navigation
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { label: 'Accueil', href: '/' },
                                { label: 'À Propos', href: '/a-propos' },
                                { label: 'Nos Suites', href: '/suites' },
                                { label: 'Galerie', href: '/galerie' },
                                { label: 'Contact', href: '/contact' },
                            ].map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-white/50 text-sm hover:text-[#f7a404] transition-colors duration-200 inline-block group"
                                    >
                                        {item.label}
                                        <span className="block max-w-0 group-hover:max-w-full h-[1px] bg-[#f7a404] transition-all duration-300" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact & infos pratiques */}
                    <div>
                        <h3 className="text-white text-sm uppercase tracking-[0.2em] font-semibold mb-6">
                            Contact & Accès
                        </h3>
                        <ul className="space-y-4 text-white/60 text-sm">
                            <li className="flex items-start gap-3">
                                <svg className="w-4 h-4 mt-0.5 text-[#f7a404]/70 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>Abidjan, Côte d'Ivoire - Cocody</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <svg className="w-4 h-4 text-[#f7a404]/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span>+225 05 05 05 05 05</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <svg className="w-4 h-4 text-[#f7a404]/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <a href="mailto:contact@suitesorive.com" className="hover:text-[#f7a404] transition-colors">
                                    contact@suitesorive.com
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Réserver & information */}
                    <div>
                        <h3 className="text-white text-sm uppercase tracking-[0.2em] font-semibold mb-6">
                            Réservez maintenant
                        </h3>
                        <p className="text-white/50 text-sm mb-5">
                            Disponibilité et tarifs en temps réel. Offrez-vous le meilleur séjour.
                        </p>
                        <Link
                            href="/reservation"
                            className="inline-flex items-center gap-2 px-6 py-3 border border-[#f7a404] text-[#f7a404] text-sm uppercase tracking-wider font-semibold rounded-full hover:bg-[#f7a404] hover:text-[#0a0a0a] transition-all duration-300 group"
                        >
                            Vérifier les disponibilités
                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </Link>
                    </div>
                </div>

                {/* Ligne décorative */}
                <div className="relative my-12">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-white/10"></div>
                    </div>
                    <div className="relative flex justify-center">
                        <div className="bg-[#0a0a0a] px-4">
                            <svg className="w-5 h-5 text-[#f7a404]/40" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Copyright & liens légaux */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-white/30 text-xs uppercase tracking-wider">
                    <div className="order-2 md:order-1">
                        © {currentYear} Suites Orive — Tous droits réservés
                    </div>
                    <div className="flex gap-6 order-1 md:order-2">
                        <Link href="/mentions-legales" className="hover:text-[#f7a404] transition-colors">
                            Mentions légales
                        </Link>
                        <Link href="/confidentialite" className="hover:text-[#f7a404] transition-colors">
                            Confidentialité
                        </Link>
                        <button
                            onClick={scrollToTop}
                            className="flex items-center gap-1 hover:text-[#f7a404] transition-colors"
                        >
                            <span>Haut</span>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    )
}
