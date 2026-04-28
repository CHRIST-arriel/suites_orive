import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import { CalendarCheck, Search, Filter } from 'lucide-react';

export default function Reservations() {
    const bookings = [
        { id: '#RES-001', client: 'Jean Dupont', suite: 'Suite Royale', dates: '12 - 15 Mai', amount: '450 €', status: 'Confirmé' },
        { id: '#RES-002', client: 'Marie Curie', suite: 'Suite Océan', dates: '18 - 20 Mai', amount: '320 €', status: 'En attente' },
        { id: '#RES-003', client: 'Lucas Martin', suite: 'Suite Prestige', dates: '22 - 25 Mai', amount: '600 €', status: 'Confirmé' },
        { id: '#RES-004', client: 'Sophie Lemaire', suite: 'Suite Royale', dates: '01 - 05 Juin', amount: '750 €', status: 'Annulé' },
        { id: '#RES-005', client: 'Thomas Dubois', suite: 'Suite Océan', dates: '10 - 12 Juin', amount: '320 €', status: 'Confirmé' },
    ];

    return (
        <AdminLayout>
            <Head title="Réservations | Admin" />
            
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <CalendarCheck className="w-6 h-6 text-[#03508a]" />
                        Gestion des Réservations
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">Consultez et gérez toutes les réservations de vos clients.</p>
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors">
                        <Filter className="w-4 h-4" />
                        Filtrer
                    </button>
                    <button className="px-4 py-2 bg-[#03508a] text-white rounded-lg hover:bg-[#023b66] transition-colors shadow-sm">
                        Nouvelle Réservation
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <div className="relative w-64">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Rechercher une réservation..." 
                            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#03508a]/20 focus:border-[#03508a] transition-all"
                        />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50/50 text-gray-500 font-medium border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4">ID</th>
                                <th className="px-6 py-4">Client</th>
                                <th className="px-6 py-4">Suite</th>
                                <th className="px-6 py-4">Dates</th>
                                <th className="px-6 py-4">Montant</th>
                                <th className="px-6 py-4">Statut</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {bookings.map((booking, index) => (
                                <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-900">{booking.id}</td>
                                    <td className="px-6 py-4 text-gray-600">{booking.client}</td>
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
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-[#03508a] hover:text-[#023b66] font-medium text-sm">Voir</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500 bg-gray-50/50">
                    <span>Affichage de 1 à 5 sur 24 réservations</span>
                    <div className="flex gap-1">
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-white transition-colors disabled:opacity-50" disabled>Précédent</button>
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-white transition-colors bg-white font-medium text-[#03508a]">1</button>
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-white transition-colors">2</button>
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-white transition-colors">3</button>
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-white transition-colors">Suivant</button>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
