import { Bell, Search, Menu } from 'lucide-react';

export default function TopBar() {
    return (
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-10">
            <div className="flex items-center gap-4">
                <button className="lg:hidden text-gray-500 hover:text-gray-700">
                    <Menu className="w-6 h-6" />
                </button>
                
                {/* Search */}
                <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-100 rounded-lg w-80 focus-within:ring-2 focus-within:ring-[#03508a]/20 focus-within:border-[#03508a] transition-all">
                    <Search className="w-4 h-4 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Rechercher..." 
                        className="bg-transparent border-none outline-none text-sm w-full placeholder-gray-400 focus:ring-0"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                {/* Notifications */}
                <button className="relative p-2 text-gray-500 hover:bg-gray-50 rounded-full transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* Profile dropdown (static for now) */}
                <div className="flex items-center gap-3 pl-4 border-l border-gray-100 cursor-pointer">
                    <div className="w-8 h-8 rounded-full bg-[#03508a] flex items-center justify-center text-white font-bold text-sm">
                        A
                    </div>
                    <div className="hidden md:block">
                        <div className="text-sm font-medium text-gray-700">Admin</div>
                        <div className="text-xs text-gray-500">Gérant</div>
                    </div>
                </div>
            </div>
        </header>
    );
}
