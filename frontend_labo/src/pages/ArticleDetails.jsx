import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { articles } from "../services/api";
import { Container, Typography } from "@mui/material";

export default function ArticleDetails() {
    const { id } = useParams();
    const [article, setArticle] = useState(null);

    useEffect(() => {
        articles.getById(id).then(res => setArticle(res.data));
    }, [id]);

    if (!article) return <p>Chargement...</p>;

    return (
        <Container sx={{ py: 8 }}>
            <Typography variant="h3">{article.title}</Typography>
            <Typography variant="body1" sx={{ mt: 2 }}>
                {article.content}
            </Typography>
        </Container>
    );
}
