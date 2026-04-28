import Sidebar from '@/Components/Admin/Sidebar';
import TopBar from '@/Components/Admin/TopBar';

export default function AdminLayout({ children }) {
    return (
        <div className="min-h-screen bg-gray-50/50 flex font-sans">
            {/* Sidebar (Desktop) */}
            <div className="hidden lg:block w-64 flex-shrink-0">
                <Sidebar />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0">
                <TopBar />
                
                <main className="flex-1 p-6 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
