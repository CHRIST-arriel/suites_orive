import { Link, usePage } from '@inertiajs/react'
import Logo from '../../../public/images/logo.png'
import '@/../../resources/css/home.css'
import '@/../../resources/css/navbar.css'

export default function Navbar() {
    const { url } = usePage();

    return (
        <nav className="navbar">
            <div className="logo navbar-container">

                {/* Logo */}
                <Link href="/" className="navbar-logo-link">
                    <img src={Logo} alt="logo" />
                </Link>

                {/* Liens */}
                <ul className="navbar-links">
                    {[
                        { label: 'Accueil', href: '/' },
                        { label: 'A propos', href: '/about' },
                        { label: 'Nos suites', href: '/rooms' },
                        { label: 'Galerie', href: '/gallery' },
                        { label: 'Contactez-nous', href: '/contact' },
                    ].map((item) => {
                        const isActive = url === item.href || (item.href !== '/' && url.startsWith(item.href));
                        return (
                        <li key={item.href}>
                            <Link href={item.href} className={`navbar-link ${isActive ? 'active' : ''}`}>
                                {item.label}
                            </Link>
                        </li>
                    )})}
                </ul>

                {/* Bouton réservation */}
                <Link href="/contact" className="navbar-btn">
                    Réserver
                </Link>

            </div>
        </nav>
    )
}