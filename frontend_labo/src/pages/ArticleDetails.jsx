import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { articles } from "../services/api";
import {
    Container,
    Typography,
    Box,
    Paper,
    Button,
    CircularProgress,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import RichTextContent from "../components/RichTextContent";

const navy = "#1a3a5c";
const accent = "#2979b8";

export default function ArticleDetails() {
    const { id } = useParams();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        articles.getOne(id)
            .then((res) => setArticle(res.data))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
                <CircularProgress sx={{ color: accent }} />
            </Box>
        );
    }

    if (!article) return <Typography sx={{ p: 4 }}>Article introuvable.</Typography>;

    return (
        <Container maxWidth="md" sx={{ py: 5, px: { xs: 2, md: 4 } }}>
            <Button
                component={Link}
                to="/articles"
                startIcon={<ArrowBackIcon />}
                sx={{
                    mb: 3,
                    textTransform: "none",
                    fontWeight: 600,
                    color: navy,
                    "&:hover": { backgroundColor: "rgba(26,58,92,0.08)" },
                }}
            >
                Retour aux publications
            </Button>

            <Paper
                elevation={0}
                sx={{
                    p: { xs: 3, md: 5 },
                    borderRadius: 3,
                    border: "1px solid rgba(41,121,184,0.15)",
                    backgroundColor: "rgba(255,255,255,0.95)",
                }}
            >
                <Typography
                    variant="h4"
                    component="h1"
                    fontWeight={700}
                    sx={{ color: navy, mb: 3, lineHeight: 1.3 }}
                >
                    {article.title}
                </Typography>

                {(article.author || article.published_at || article.year) && (
                    <Typography
                        variant="body2"
                        sx={{ color: accent, fontWeight: 600, mb: 3, display: "block" }}
                    >
                        {article.author}
                        {(article.author && (article.published_at || article.year)) && " · "}
                        {article.published_at
                            ? new Date(article.published_at).toLocaleDateString("fr-FR", {
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                              })
                            : article.year}
                    </Typography>
                )}

                <RichTextContent
                    text={article.content || "Aucun contenu disponible."}
                    sx={{
                        fontSize: "1.05rem",
                        color: navy,
                        "& a": { color: accent },
                    }}
                />
            </Paper>
        </Container>
    );
}
