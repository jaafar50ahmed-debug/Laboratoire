import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { articles } from '../../services/api';
import {
    Container,
    Paper,
    Typography,
    Box,
    Button,
    Chip,
    IconButton,
} from '@mui/material';
import {
    Add as AddIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Publish as PublishIcon,
} from '@mui/icons-material';

export default function MyArticles() {
    const navigate = useNavigate();
    const [articlesList, setArticlesList] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMyArticles();
    }, []);

    const fetchMyArticles = async () => {
        try {
            const response = await articles.getMy();
            setArticlesList(response.data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePublish = async (id) => {
        if (!confirm('Publier cet article ?')) return;
        try {
            await articles.publish(id);
            fetchMyArticles();
            alert('Article publié avec succès');
        } catch (error) {
            alert('Erreur lors de la publication');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Supprimer cet article ?')) return;
        try {
            await articles.delete(id);
            fetchMyArticles();
            alert('Article supprimé');
        } catch (error) {
            alert('Erreur lors de la suppression');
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
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" component="h1" fontWeight="bold">
                    Mes Articles
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    component={Link}
                    to="/articles/new"
                >
                    Nouvel Article
                </Button>
            </Box>

            {articlesList.length === 0 ? (
                <Paper sx={{ p: 4, textAlign: 'center' }}>
                    <Typography color="text.secondary" paragraph>
                        Vous n'avez pas encore d'articles
                    </Typography>
                    <Button
                        variant="contained"
                        component={Link}
                        to="/articles/new"
                    >
                        Créer mon premier article
                    </Button>
                </Paper>
            ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {articlesList.map(article => (
                        <Paper key={article.id} sx={{ p: 3 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <Box sx={{ flex: 1 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                                        <Typography variant="h6">
                                            {article.title}
                                        </Typography>
                                        <Chip
                                            label={article.published_at ? 'Publié' : 'Brouillon'}
                                            color={article.published_at ? 'success' : 'warning'}
                                            size="small"
                                        />
                                    </Box>
                                    <Typography variant="body2" color="text.secondary" paragraph sx={{
                                        display: '-webkit-box',
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden',
                                    }}>
                                        {article.content?.substring(0, 150)}...
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        Créé le {new Date(article.created_at).toLocaleDateString('fr-FR')}
                                        {article.published_at && (
                                            <> • Publié le {new Date(article.published_at).toLocaleDateString('fr-FR')}</>
                                        )}
                                    </Typography>
                                </Box>

                                <Box sx={{ display: 'flex', gap: 1, ml: 2 }}>
                                    {!article.published_at && (
                                        <IconButton
                                            color="success"
                                            onClick={() => handlePublish(article.id)}
                                            title="Publier"
                                        >
                                            <PublishIcon />
                                        </IconButton>
                                    )}
                                    <IconButton
                                        color="primary"
                                        onClick={() => navigate(`/articles/${article.id}/edit`)}
                                        title="Modifier"
                                    >
                                        <EditIcon />
                                    </IconButton>
                                    <IconButton
                                        color="error"
                                        onClick={() => handleDelete(article.id)}
                                        title="Supprimer"
                                    >
                                        <DeleteIcon />
                                    </IconButton>
                                </Box>
                            </Box>
                        </Paper>
                    ))}
                </Box>
            )}
        </Container>
    );
}