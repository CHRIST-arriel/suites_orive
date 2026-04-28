import { Link, usePage } from '@inertiajs/react';
import { 
    LayoutDashboard, 
    CalendarCheck, 
    BedDouble, 
    Users, 
    MessageSquare, 
    Settings,
    LogOut
} from 'lucide-react';

export default function Sidebar() {
    const { url } = usePage();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Tableau de bord', href: '/admin/dashboard' },
        { icon: CalendarCheck, label: 'Réservations', href: '/admin/reservations' },
        { icon: BedDouble, label: 'Chambres', href: '/admin/rooms' },
        { icon: MessageSquare, label: 'Messages', href: '/admin/messages' },
        { icon: Settings, label: 'Paramètres', href: '/admin/settings' },
    ];

    return (
        <aside className="fixed inset-y-0 left-0 bg-white w-64 border-r border-gray-100 flex flex-col z-20 transition-transform duration-300">
            {/* Logo area */}
            <div className="h-16 flex items-center px-6 border-b border-gray-100">
                <Link href="/" className="text-[#f7a404] text-xl uppercase tracking-widest font-serif font-bold">
                    Suites Orive
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">Menu Principal</div>
                {menuItems.map((item) => {
                    const isActive = url.startsWith(item.href);
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors duration-200 ${
                                isActive 
                                    ? 'bg-[#03508a]/10 text-[#03508a]' 
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-[#03508a]'
                            }`}
                        >
                            <Icon className={`w-5 h-5 ${isActive ? 'text-[#03508a]' : 'text-gray-400'}`} />
                            <span className="font-medium text-sm">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom actions */}
            <div className="p-4 border-t border-gray-100">
                <Link
                    href="/"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
                >
                    <LogOut className="w-5 h-5 text-gray-400" />
                    <span className="font-medium text-sm">Déconnexion</span>
                </Link>
            </div>
        </aside>
    );
}
