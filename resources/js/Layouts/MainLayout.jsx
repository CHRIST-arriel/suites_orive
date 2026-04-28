import Navbar from '@/Components/Navbar' ;
import Footer from '@/Components/Footer' ;
import { useState, useEffect } from 'react';

export default function MainLayout({children}) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <div className='min-h-screen flex flex-col' style={{ backgroundColor: 'var(--body-bg)' }}>
            <Navbar />
            <main className='flex-1'>
                {children}
            </main>
            <Footer />

            {/* Bouton Scroll to Top */}
            <button
                onClick={scrollToTop}
                className={`fixed bottom-8 right-8 p-3 rounded-full bg-[var(--blue,#03508a)] text-white shadow-lg transition-all duration-300 z-50 hover:-translate-y-1 ${
                    isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
                style={{ backgroundColor: 'var(--blue, #03508a)' }}
                aria-label="Retour en haut"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
            </button>
        </div>
    )
}
