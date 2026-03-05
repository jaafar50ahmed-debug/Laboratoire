import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { admin } from '../../services/api';
import {
    Container,
    Grid,
    Typography,
    Box,
    Card,
    CardContent,
    CardActionArea,
} from '@mui/material';
import {
    People as PeopleIcon,
    HourglassEmpty as HourglassIcon,
    Work as WorkIcon,
    Article as ArticleIcon,
    Mail as MailIcon, // ✅ icône pour les contacts
} from '@mui/icons-material';

export default function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await admin.getStats();
            setStats(response.data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const StatCard = ({ title, value, subtitle, icon: Icon, color, to }) => (
        <Card>
            <CardActionArea component={Link} to={to || '#'}>
                <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <Box>
                            <Typography color="text.secondary" gutterBottom variant="body2">
                                {title}
                            </Typography>
                            <Typography variant="h3" component="div" sx={{ fontWeight: 'bold', color }}>
                                {value || 0}
                            </Typography>
                            {subtitle && (
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                    {subtitle}
                                </Typography>
                            )}
                        </Box>
                        <Box
                            sx={{
                                width: 60,
                                height: 60,
                                borderRadius: '50%',
                                bgcolor: `${color}15`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <Icon sx={{ fontSize: 32, color }} />
                        </Box>
                    </Box>
                </CardContent>
            </CardActionArea>
        </Card>
    );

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
                Dashboard Administrateur
            </Typography>

            {/* Statistiques */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Utilisateurs"
                        value={stats?.total_users}
                        subtitle={`${stats?.active_users || 0} actifs`}
                        icon={PeopleIcon}
                        color="#1976d2"
                    />
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="En attente"
                        value={stats?.pending_users}
                        subtitle="À valider"
                        icon={HourglassIcon}
                        color="#ff9800"
                        to="/admin/pending-users"
                    />
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Projets"
                        value={stats?.total_projects}
                        subtitle={`${stats?.active_projects || 0} actifs`}
                        icon={WorkIcon}
                        color="#4caf50"
                        to="/admin/projects"
                    />
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Articles"
                        value={stats?.total_articles}
                        subtitle={`${stats?.published_articles || 0} publiés`}
                        icon={ArticleIcon}
                        color="#9c27b0"
                        to="/admin/articles"
                    />
                </Grid>

                {/* ✅ Nouvelle carte pour les contacts */}
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Messages"
                        value={stats?.total_contacts}
                        subtitle={`${stats?.nouveau_contacts || 0} nouveaux`}
                        icon={MailIcon}
                        color="#e91e63"
                        to="/admin/contacts"
                    />
                </Grid>
            </Grid>

            {/* Menu rapide */}
            <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
                Actions rapides
            </Typography>
            <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                    <Card>
                        <CardActionArea component={Link} to="/admin/pending-users" sx={{ p: 3 }}>
                            <Typography variant="h6" gutterBottom>
                                Valider inscriptions
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Approuver ou rejeter les nouvelles demandes
                            </Typography>
                        </CardActionArea>
                    </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Card>
                        <CardActionArea component={Link} to="/admin/projects" sx={{ p: 3 }}>
                            <Typography variant="h6" gutterBottom>
                                Gérer projets
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Créer, modifier et assigner des projets
                            </Typography>
                        </CardActionArea>
                    </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Card>
                        <CardActionArea component={Link} to="/admin/users" sx={{ p: 3 }}>
                            <Typography variant="h6" gutterBottom>
                                Gérer utilisateurs
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Voir et gérer tous les utilisateurs
                            </Typography>
                        </CardActionArea>
                    </Card>
                </Grid>

                {/* ✅ Nouveau menu rapide pour les contacts */}
                <Grid item xs={12} md={4}>
                    <Card>
                        <CardActionArea component={Link} to="/admin/contacts" sx={{ p: 3 }}>
                            <Typography variant="h6" gutterBottom>
                                Gérer messages
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Lire et répondre aux messages des utilisateurs
                            </Typography>
                        </CardActionArea>
                    </Card>
                </Grid>
            </Grid>
        </Container>
    );
}