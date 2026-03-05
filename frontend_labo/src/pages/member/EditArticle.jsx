import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { articles } from "../../services/api";
import {
    Container,
    Paper,
    Typography,
    Box,
    TextField,
    Button,
    Alert,
    CircularProgress,
} from "@mui/material";
import { Save as SaveIcon, Cancel as CancelIcon } from "@mui/icons-material";

export default function EditArticle() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [formData, setFormData] = useState({ title: "", content: "" });
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        articles
            .getOne(id)
            .then((res) => {
                setFormData({
                    title: res.data.title || "",
                    content: res.data.content || "",
                });
            })
            .catch(() => setError("Article introuvable"))
            .finally(() => setFetching(false));
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            await articles.update(id, formData);
            alert("Article modifié avec succès");
            navigate("/my-articles");
        } catch (err) {
            setError(err.response?.data?.message || "Erreur lors de la modification");
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: 4, px: { xs: 2, md: 4 } }}>
            <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" sx={{ mb: 4 }}>
                Modifier l'article
            </Typography>

            {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                </Alert>
            )}

            <Paper sx={{ p: { xs: 3, md: 5 }, maxWidth: 900, mx: "auto" }}>
                <Box component="form" onSubmit={handleSubmit}>
                    <TextField
                        fullWidth
                        label="Titre de l'article"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                        sx={{ mb: 3 }}
                        placeholder="Entrez le titre de votre article"
                    />

                    <TextField
                        fullWidth
                        label="Contenu"
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        required
                        multiline
                        minRows={20}
                        maxRows={40}
                        placeholder="Rédigez votre article ici… Les retours à la ligne seront conservés. Les liens (https://…) seront cliquables automatiquement."
                        sx={{
                            mb: 2,
                            "& .MuiInputBase-root": { alignItems: "flex-start" },
                            "& textarea": { lineHeight: 1.7, minHeight: 400 },
                        }}
                    />

                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 3 }}>
                        {formData.content.length} caractères · Les sauts de ligne et liens URL sont conservés
                    </Typography>

                    <Box sx={{ display: "flex", gap: 2 }}>
                        <Button
                            type="submit"
                            variant="contained"
                            size="large"
                            disabled={loading || !formData.title || !formData.content}
                            startIcon={<SaveIcon />}
                        >
                            {loading ? "Enregistrement…" : "Enregistrer"}
                        </Button>
                        <Button
                            variant="outlined"
                            size="large"
                            startIcon={<CancelIcon />}
                            onClick={() => navigate("/my-articles")}
                        >
                            Annuler
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Container>
    );
}
