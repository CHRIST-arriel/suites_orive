import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import { MessageSquare, Mail } from 'lucide-react';

export default function Messages() {
    const messages = [
        { id: 1, name: 'Alice Dupont', email: 'alice@example.com', subject: 'Demande de disponibilité', date: 'Aujourd\'hui, 10:30', isRead: false },
        { id: 2, name: 'Marc Tremblay', email: 'marc@example.com', subject: 'Question sur le parking', date: 'Hier, 14:15', isRead: true },
        { id: 3, name: 'Sophie Lemaire', email: 'sophie@example.com', subject: 'Annulation de réservation', date: 'Il y a 2 jours', isRead: true },
    ];

    return (
        <AdminLayout>
            <Head title="Messages | Admin" />
            
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <MessageSquare className="w-6 h-6 text-[#03508a]" />
                    Messages et Contacts
                </h1>
                <p className="text-gray-500 text-sm mt-1">Consultez les messages reçus depuis le formulaire de contact du site.</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-100">
                    {messages.map((message) => (
                        <div key={message.id} className={`p-4 sm:p-5 hover:bg-gray-50/50 transition-colors flex gap-4 ${!message.isRead ? 'bg-blue-50/20' : ''}`}>
                            <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[#03508a]/10 text-[#03508a] flex-shrink-0">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                    <h3 className={`text-sm sm:text-base truncate ${!message.isRead ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}>
                                        {message.name}
                                    </h3>
                                    <span className="text-xs text-gray-500 whitespace-nowrap ml-2">{message.date}</span>
                                </div>
                                <div className="flex items-center gap-2 mb-1 text-sm">
                                    <span className="text-gray-500">{message.email}</span>
                                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                    <span className={`truncate ${!message.isRead ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>
                                        {message.subject}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-500 truncate mt-1">
                                    Bonjour, je souhaiterais savoir s'il est possible de réserver une suite pour 3 nuits la semaine prochaine...
                                </p>
                            </div>
                            <div className="flex flex-col justify-center gap-2 flex-shrink-0 border-l border-gray-100 pl-4 ml-2">
                                <button className="text-xs font-medium text-[#03508a] hover:underline">Répondre</button>
                                <button className="text-xs font-medium text-red-600 hover:underline">Supprimer</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AdminLayout>
    );
}
