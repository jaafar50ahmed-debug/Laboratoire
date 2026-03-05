import { useEffect, useState } from 'react';
import axios from 'axios';

function Contacts() {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => { fetchContacts(); }, []);

    const api = axios.create({
        baseURL: 'http://backend_labo.test/api',
        headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'application/json'
        }
    });

    const fetchContacts = () => {
        api.get('/admin/contacts')
            .then(res => { setContacts(res.data); setLoading(false); })
            .catch(err => { setError(err.response?.data?.message || 'Erreur'); setLoading(false); });
    };

    const marquerTraite = (id) => {
        api.post(`/admin/contacts/${id}/traite`)
            .then(() => setContacts(contacts.map(c => c.id === id ? { ...c, is_treated: true } : c)))
            .catch(err => console.error(err));
    };

    const supprimerContact = (id) => {
        if (!window.confirm('Supprimer ce message ?')) return;
        api.delete(`/admin/contacts/${id}`)
            .then(() => setContacts(contacts.filter(c => c.id !== id)))
            .catch(err => console.error(err));
    };

    if (loading) return <p>Chargement...</p>;
    if (error) return <p>Erreur: {error}</p>;

    return (
        <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto', minHeight: '90vh' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '20px', color: '#1e3a8a' }}>
                Messages de contact ({contacts.filter(c => !c.is_treated).length} non traités)
            </h1>

            {contacts.length === 0 ? (
                <p style={{ fontSize: '1.2rem', color: '#555' }}>Aucun message reçu</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {contacts.map(c => (
                        <div
                            key={c.id}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                padding: '20px',
                                borderRadius: '12px',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                                backgroundColor: c.is_treated ? 'white' : '#fff8e0',
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <div>
                                    <strong>{c.name}</strong> — <a href={`mailto:${c.email}`} style={{ color: '#2563eb' }}>{c.email}</a>
                                </div>
                                <div style={{ fontStyle: 'italic', color: '#555' }}>
                                    {new Date(c.created_at).toLocaleString('fr-FR')}
                                </div>
                            </div>

                            <div style={{ marginBottom: '10px', color: '#333', lineHeight: '1.5' }}>
                                {c.message}
                            </div>

                            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                {!c.is_treated && (
                                    <button
                                        onClick={() => marquerTraite(c.id)}
                                        style={{
                                            backgroundColor: '#1e3a8a',
                                            color: 'white',
                                            border: 'none',
                                            padding: '8px 16px',
                                            borderRadius: '8px',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Marquer comme traité
                                    </button>
                                )}
                                <button
                                    onClick={() => supprimerContact(c.id)}
                                    style={{
                                        backgroundColor: '#FEBC0C',
                                        color: 'white',
                                        border: 'none',
                                        padding: '8px 16px',
                                        borderRadius: '8px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Supprimer
                                </button>
                                <span style={{ marginLeft: 'auto', fontWeight: 'bold', color: c.is_treated ? '#16a34a' : '#FEBC0C' }}>
                                    {c.is_treated ? 'Traité' : 'Nouveau'}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Contacts;
