import React, { useState, useEffect } from 'react';
import { admin } from '../../services/api';
import {
    Container,
    Paper,
    Typography,
    Box,
    Button,
    Chip,
    Divider,
    Alert,
} from '@mui/material';
import {
    Check as CheckIcon,
    Close as CloseIcon,
    Email as EmailIcon,
    Phone as PhoneIcon,
    School as SchoolIcon,
} from '@mui/icons-material';

export default function PendingUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPendingUsers();
    }, []);

    const fetchPendingUsers = async () => {
        try {
            const response = await admin.getPendingUsers();
            setUsers(response.data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (userId) => {
        if (!confirm('Approuver cet utilisateur ?')) return;

        try {
            await admin.approveUser(userId);
            setUsers(users.filter(u => u.id !== userId));
            alert('Utilisateur approuvé avec succès');
        } catch (error) {
            alert('Erreur lors de l\'approbation');
        }
    };

    const handleReject = async (userId) => {
        if (!confirm('Rejeter et supprimer cet utilisateur ?')) return;

        try {
            await admin.rejectUser(userId);
            setUsers(users.filter(u => u.id !== userId));
            alert('Utilisateur rejeté');
        } catch (error) {
            alert('Erreur lors du rejet');
        }
    };

    if (loading) {
        return (
            <Container sx={{ py: 4, textAlign: 'center' }}>
                <Typography>Chargement...</Typography>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" sx={{ mb: 4 }}>
                Demandes d'inscription en attente
            </Typography>

            {users.length === 0 ? (
                <Alert severity="info">
                    Aucune demande en attente
                </Alert>
            ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {users.map(user => (
                        <Paper key={user.id} sx={{ p: 3 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="h6" gutterBottom>
                                        {user.first_name} {user.last_name}
                                    </Typography>

                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <EmailIcon fontSize="small" color="action" />
                                            <Typography variant="body2" color="text.secondary">
                                                {user.email}
                                            </Typography>
                                        </Box>

                                        {user.phone && (
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <PhoneIcon fontSize="small" color="action" />
                                                <Typography variant="body2" color="text.secondary">
                                                    {user.phone}
                                                </Typography>
                                            </Box>
                                        )}

                                        {user.grade && (
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <SchoolIcon fontSize="small" color="action" />
                                                <Typography variant="body2" color="text.secondary">
                                                    {user.grade}
                                                </Typography>
                                            </Box>
                                        )}
                                    </Box>

                                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
                                        Inscrit le : {new Date(user.created_at).toLocaleDateString('fr-FR')}
                                    </Typography>
                                </Box>

                                <Box sx={{ display: 'flex', gap: 1, ml: 2 }}>
                                    <Button
                                        variant="contained"
                                        color="success"
                                        startIcon={<CheckIcon />}
                                        onClick={() => handleApprove(user.id)}
                                    >
                                        Approuver
                                    </Button>
                                    <Button
                                        variant="contained"
                                        color="error"
                                        startIcon={<CloseIcon />}
                                        onClick={() => handleReject(user.id)}
                                    >
                                        Rejeter
                                    </Button>
                                </Box>
                            </Box>
                        </Paper>
                    ))}
                </Box>
            )}
        </Container>
    );
}
