import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import { BedDouble, Plus } from 'lucide-react';

export default function Rooms() {
    const rooms = [
        { id: 1, name: 'Suite Royale', type: 'Suite', price: '150 € / nuit', status: 'Disponible', capacity: '2 Adultes, 1 Enfant' },
        { id: 2, name: 'Suite Océan', type: 'Suite', price: '160 € / nuit', status: 'Occupée', capacity: '2 Adultes' },
        { id: 3, name: 'Suite Prestige', type: 'Suite Supérieure', price: '200 € / nuit', status: 'Maintenance', capacity: '2 Adultes, 2 Enfants' },
        { id: 4, name: 'Chambre Classique', type: 'Standard', price: '90 € / nuit', status: 'Disponible', capacity: '2 Adultes' },
    ];

    return (
        <AdminLayout>
            <Head title="Chambres | Admin" />
            
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <BedDouble className="w-6 h-6 text-[#03508a]" />
                        Gestion des Chambres
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">Gérez vos suites, leurs tarifs et leurs disponibilités.</p>
                </div>
                <button className="px-4 py-2 bg-[#03508a] text-white rounded-lg flex items-center gap-2 hover:bg-[#023b66] transition-colors shadow-sm">
                    <Plus className="w-4 h-4" />
                    Ajouter une chambre
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {rooms.map((room) => (
                    <div key={room.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                        <div className="h-40 bg-gray-200 relative">
                            {/* Espace pour l'image de la chambre */}
                            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                                <BedDouble className="w-12 h-12 opacity-20" />
                            </div>
                            <div className="absolute top-3 right-3">
                                <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold shadow-sm ${
                                    room.status === 'Disponible' ? 'bg-green-100 text-green-800' :
                                    room.status === 'Occupée' ? 'bg-blue-100 text-blue-800' :
                                    'bg-orange-100 text-orange-800'
                                }`}>
                                    {room.status}
                                </span>
                            </div>
                        </div>
                        <div className="p-5">
                            <h3 className="text-lg font-bold text-gray-900">{room.name}</h3>
                            <p className="text-[#f7a404] text-sm font-medium mb-3">{room.type}</p>
                            
                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Tarif de base</span>
                                    <span className="font-semibold text-gray-900">{room.price}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Capacité</span>
                                    <span className="text-gray-700">{room.capacity}</span>
                                </div>
                            </div>
                            
                            <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                                <button className="text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors">Modifier</button>
                                <button className="text-[#03508a] hover:text-[#023b66] text-sm font-medium transition-colors">Gérer les disponibilités</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}
