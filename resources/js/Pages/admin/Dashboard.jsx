import AdminLayout from '@/Layouts/AdminLayout';
import { 
    Users, 
    CalendarCheck, 
    TrendingUp, 
    BedDouble,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';

export default function Dashboard() {
    
    const stats = [
        { title: "Réservations", value: "124", trend: "+12%", positive: true, icon: CalendarCheck, color: "bg-blue-50 text-blue-600" },
        { title: "Revenu Hebdo.", value: "2.4M FCFA", trend: "+8%", positive: true, icon: TrendingUp, color: "bg-green-50 text-green-600" },
        { title: "Chambres Libres", value: "8/15", trend: "-2", positive: false, icon: BedDouble, color: "bg-orange-50 text-orange-600" },
        { title: "Nouveaux Clients", value: "45", trend: "+15%", positive: true, icon: Users, color: "bg-purple-50 text-purple-600" },
    ];

    const recentBookings = [
        { id: "#RES-001", client: "Marie Kouadio", suite: "Suite Prestige", dates: "12 - 15 Mai", status: "Confirmé", amount: "360 000 FCFA" },
        { id: "#RES-002", client: "Jean-Paul B.", suite: "Suite Supérieure", dates: "14 - 16 Mai", status: "En attente", amount: "150 000 FCFA" },
        { id: "#RES-003", client: "Awa Sylla", suite: "Suite Classique", dates: "18 - 20 Mai", status: "Confirmé", amount: "100 000 FCFA" },
        { id: "#RES-004", client: "Koffi N'Guessan", suite: "Suite Prestige", dates: "20 - 25 Mai", status: "Annulé", amount: "600 000 FCFA" },
    ];

    return (
        <AdminLayout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Vue d'ensemble</h1>
                <p className="text-gray-500 text-sm mt-1">Bienvenue sur votre tableau de bord, voici un résumé de l'activité.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <div key={i} className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                                    <Icon className="w-6 h-6" />
                                </div>
                                <div className={`flex items-center gap-1 text-sm font-medium ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                                    {stat.positive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                                    <span>{stat.trend}</span>
                                </div>
                            </div>
                            <h3 className="text-gray-500 text-sm font-medium">{stat.title}</h3>
                            <div className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</div>
                        </div>
                    );
                })}
            </div>

            {/* Recent Bookings Table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="font-semibold text-gray-900">Réservations Récentes</h2>
                    <button className="text-sm font-medium text-[#03508a] hover:text-[#023b66]">Voir tout</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50/50 text-gray-500">
                            <tr>
                                <th className="px-6 py-4 font-medium">ID</th>
                                <th className="px-6 py-4 font-medium">Client</th>
                                <th className="px-6 py-4 font-medium">Suite</th>
                                <th className="px-6 py-4 font-medium">Dates</th>
                                <th className="px-6 py-4 font-medium">Montant</th>
                                <th className="px-6 py-4 font-medium">Statut</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {recentBookings.map((booking, i) => (
                                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4 text-gray-500">{booking.id}</td>
                                    <td className="px-6 py-4 font-medium text-gray-900">{booking.client}</td>
                                    <td className="px-6 py-4 text-gray-600">{booking.suite}</td>
                                    <td className="px-6 py-4 text-gray-600">{booking.dates}</td>
                                    <td className="px-6 py-4 font-medium text-gray-900">{booking.amount}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                                            booking.status === 'Confirmé' ? 'bg-green-50 text-green-700' :
                                            booking.status === 'En attente' ? 'bg-orange-50 text-orange-700' :
                                            'bg-red-50 text-red-700'
                                        }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
