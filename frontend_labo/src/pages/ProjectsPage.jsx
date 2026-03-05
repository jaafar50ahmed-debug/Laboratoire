import React, { useEffect, useState } from "react";
import { projects } from "../services/api";
import {
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardActions,
    Button,
    Box,
    CircularProgress,
    Chip,
} from "@mui/material";
import { Link } from "react-router-dom";
import ScienceIcon from "@mui/icons-material/Science";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

/* ── Couleurs thème ── */
const navy = "#1a3a5c";
const navyHover = "#1e4976";
const accent = "#2979b8";

/* ── Couleur badge selon statut ── */
const statusColor = (status) => {
    if (!status) return { bg: "#e3eaf2", color: navy };
    const s = status.toLowerCase();
    if (s.includes("en cours") || s.includes("actif")) return { bg: "#e3f2fd", color: "#1565c0" };
    if (s.includes("terminé") || s.includes("clôt")) return { bg: "#e8f5e9", color: "#2e7d32" };
    if (s.includes("suspendu") || s.includes("pause")) return { bg: "#fff3e0", color: "#e65100" };
    return { bg: "#e3eaf2", color: navy };
};

/* ── SVG topo background ── */
const topoBg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='700'%3E%3Cstyle%3Epath%7Bfill:none;stroke:%23bfcfdf;stroke-width:0.9;opacity:0.6%7D%3C/style%3E%3Cpath d='M-50,350 Q80,260 180,350 T430,350 T680,350 T930,350'/%3E%3Cpath d='M-50,300 Q80,210 180,300 T430,300 T680,300 T930,300'/%3E%3Cpath d='M-50,400 Q80,310 180,400 T430,400 T680,400 T930,400'/%3E%3Cpath d='M-50,250 Q100,160 200,250 T460,250 T720,250 T980,250'/%3E%3Cpath d='M-50,450 Q100,360 200,450 T460,450 T720,450 T980,450'/%3E%3Cpath d='M-50,200 Q120,110 230,200 T490,200 T750,200'/%3E%3Cpath d='M-50,500 Q120,410 230,500 T490,500 T750,500'/%3E%3Cpath d='M-50,150 Q140,60 260,150 T520,150 T780,150'/%3E%3Cpath d='M-50,550 Q140,460 260,550 T520,550 T780,550'/%3E%3Cpath d='M-50,100 Q160,10 290,100 T560,100 T830,100'/%3E%3Cpath d='M-50,600 Q160,510 290,600 T560,600 T830,600'/%3E%3C/svg%3E")`;

export default function ProjectsPage() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        projects.getAll()
            .then(res => {
                const apiData = res.data.data || res.data;
                setData(Array.isArray(apiData) ? apiData : []);
            })
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <Box
            sx={{
                minHeight: "100vh",
                backgroundColor: "#eef2f7",
                backgroundImage: topoBg,
                backgroundSize: "700px 700px",
                backgroundRepeat: "repeat",
                py: 5,
            }}
        >
            <Container maxWidth="lg">

                {/* ── En-tête ── */}
                <Box sx={{ mb: 4 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 0.5 }}>
                        <Box
                            sx={{
                                width: 4,
                                height: 34,
                                borderRadius: 2,
                                background: `linear-gradient(180deg, ${accent}, ${navy})`,
                                flexShrink: 0,
                            }}
                        />
                        <Typography
                            variant="h4"
                            fontWeight={700}
                            sx={{ color: navy, letterSpacing: "-0.01em" }}
                        >
                            Nos Projets de Recherche
                        </Typography>
                    </Box>
                    {!loading && (
                        <Typography variant="body2" sx={{ color: "#607d9a", pl: "20px" }}>
                            {data.length} projet{data.length !== 1 ? "s" : ""} enregistré{data.length !== 1 ? "s" : ""}
                        </Typography>
                    )}
                </Box>

                {/* ── Loading ── */}
                {loading && (
                    <Box sx={{ textAlign: "center", py: 10 }}>
                        <CircularProgress sx={{ color: accent }} />
                        <Typography sx={{ mt: 2, color: "#607d9a" }}>
                            Chargement des projets…
                        </Typography>
                    </Box>
                )}

                {/* ── Grille ── */}
                {!loading && (
                    <Grid container spacing={3}>
                        {data.map(project => {
                            const sc = statusColor(project.status);
                            return (
                                <Grid item xs={12} sm={6} md={4} key={project.id}>
                                    <Card
                                        elevation={0}
                                        sx={{
                                            height: "100%",
                                            display: "flex",
                                            flexDirection: "column",
                                            borderRadius: 3,
                                            backgroundColor: "rgba(255,255,255,0.92)",
                                            border: "1px solid rgba(41,121,184,0.13)",
                                            boxShadow: "0 2px 12px rgba(26,58,92,0.07)",
                                            transition: "all 0.25s ease",
                                            "&:hover": {
                                                boxShadow: "0 6px 24px rgba(26,58,92,0.14)",
                                                borderColor: "rgba(41,121,184,0.35)",
                                                transform: "translateY(-3px)",
                                            },
                                        }}
                                    >
                                        {/* Bandeau coloré en haut */}
                                        <Box
                                            sx={{
                                                height: 5,
                                                borderRadius: "12px 12px 0 0",
                                                background: `linear-gradient(90deg, ${accent}, ${navy})`,
                                            }}
                                        />

                                        <CardContent sx={{ flexGrow: 1, pt: 2.5, pb: 1 }}>
                                            {/* Icône + titre */}
                                            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.2, mb: 1.5 }}>
                                              
                                                <Typography
                                                    variant="h6"
                                                    fontWeight={700}
                                                    sx={{
                                                        color: navy,
                                                        fontSize: "0.97rem",
                                                        lineHeight: 1.35,
                                                    }}
                                                >
                                                    {project.name}
                                                </Typography>
                                            </Box>

                                            {/* Description */}
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    color: "#607d9a",
                                                    fontSize: "0.82rem",
                                                    lineHeight: 1.6,
                                                    mb: 2,
                                                    display: "-webkit-box",
                                                    WebkitLineClamp: 3,
                                                    WebkitBoxOrient: "vertical",
                                                    overflow: "hidden",
                                                }}
                                            >
                                                {project.description || "Aucune description disponible."}
                                            </Typography>

                                            {/* Badge statut */}
                                            {project.status && (
                                                <Chip
                                                    label={project.status}
                                                    size="small"
                                                    sx={{
                                                        backgroundColor: sc.bg,
                                                        color: sc.color,
                                                        fontWeight: 600,
                                                        fontSize: "0.72rem",
                                                        height: 22,
                                                        borderRadius: 1.5,
                                                    }}
                                                />
                                            )}
                                        </CardContent>

                                        <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
                                            <Button
                                                component={Link}
                                                to={`/projects/${project.id}`}
                                                size="small"
                                                endIcon={<ArrowForwardIcon sx={{ fontSize: "14px !important" }} />}
                                                sx={{
                                                    textTransform: "none",
                                                    fontWeight: 600,
                                                    fontSize: "0.82rem",
                                                    color: navy,
                                                    px: 1.5,
                                                    py: 0.7,
                                                    borderRadius: 2,
                                                    backgroundColor: "rgba(26,58,92,0.07)",
                                                    "&:hover": {
                                                        backgroundColor: navy,
                                                        color: "#fff",
                                                    },
                                                    transition: "all 0.2s ease",
                                                }}
                                            >
                                                Voir détails
                                            </Button>
                                        </CardActions>
                                    </Card>
                                </Grid>
                            );
                        })}
                    </Grid>
                )}

                {/* ── Vide ── */}
                {!loading && data.length === 0 && (
                    <Box sx={{ textAlign: "center", py: 10, color: "#607d9a" }}>
                        <ScienceIcon sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
                        <Typography>Aucun projet disponible pour le moment.</Typography>
                    </Box>
                )}

            </Container>
        </Box>
    );
}