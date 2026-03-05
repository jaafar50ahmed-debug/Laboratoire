import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    Container,
    Paper,
    Typography,
    Box,
    Grid,
    Card,
    CardContent,
    CardActionArea,
    Chip,
} from '@mui/material';
import {
    Article as ArticleIcon,
    Edit as EditIcon,
    Work as WorkIcon,
    Email as EmailIcon,
    Phone as PhoneIcon,
    School as SchoolIcon,
} from '@mui/icons-material';

export default function MemberDashboard() {
    const { user } = useAuth();

    const QuickActionCard = ({ icon: Icon, title, description, to, color }) => (
        <Card>
            <CardActionArea component={Link} to={to} sx={{ height: '100%' }}>
                <CardContent sx={{ textAlign: 'center', py: 4 }}>
                    <Box
                        sx={{
                            width: 80,
                            height: 80,
                            borderRadius: '50%',
                            bgcolor: `${color}15`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto',
                            mb: 2,
                        }}
                    >
                        <Icon sx={{ fontSize: 40, color }} />
                    </Box>
                    <Typography variant="h6" gutterBottom>
                        {title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {description}
                    </Typography>
                </CardContent>
            </CardActionArea>
        </Card>
    );

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" sx={{ mb: 1 }}>
                Bienvenue, {user?.first_name} {user?.last_name}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Tableau de bord chercheur
            </Typography>

            {/* Profil rapide */}
            <Paper sx={{ p: 3, mb: 4 }}>
                <Typography variant="h6" gutterBottom>
                    Mon Profil
                </Typography>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={3}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <EmailIcon color="action" fontSize="small" />
                            <Box>
                                <Typography variant="caption" color="text.secondary">
                                    Email
                                </Typography>
                                <Typography variant="body2">
                                    {user?.email}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <SchoolIcon color="action" fontSize="small" />
                            <Box>
                                <Typography variant="caption" color="text.secondary">
                                    Grade
                                </Typography>
                                <Typography variant="body2">
                                    {user?.grade || 'Non renseigné'}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <PhoneIcon color="action" fontSize="small" />
                            <Box>
                                <Typography variant="caption" color="text.secondary">
                                    Téléphone
                                </Typography>
                                <Typography variant="body2">
                                    {user?.phone || 'Non renseigné'}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Statut
                            </Typography>
                            <Box sx={{ mt: 0.5 }}>
                                <Chip
                                    label={user?.is_active ? 'Actif' : 'En attente'}
                                    color={user?.is_active ? 'success' : 'warning'}
                                    size="small"
                                />
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Paper>

            {/* Actions rapides */}
            <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
                Actions rapides
            </Typography>
            <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                    <QuickActionCard
                        icon={ArticleIcon}
                        title="Mes Articles"
                        description="Gérer mes publications"
                        to="/my-articles"
                        color="#1976d2"
                    />
                </Grid>

                <Grid item xs={12} md={4}>
                    <QuickActionCard
                        icon={EditIcon}
                        title="Nouvel Article"
                        description="Publier un nouvel article"
                        to="/articles/new"
                        color="#2e7d32"
                    />
                </Grid>

                <Grid item xs={12} md={4}>
                    <QuickActionCard
                        icon={WorkIcon}
                        title="Mes Projets"
                        description="Voir mes projets assignés"
                        to="/my-projects"
                        color="#ed6c02"
                    />
                </Grid>
            </Grid>
        </Container>
    );}