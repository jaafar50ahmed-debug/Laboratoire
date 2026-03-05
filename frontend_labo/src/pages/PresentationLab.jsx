import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Container, Box, Typography, Grid, Card, CardContent,
    Paper, Accordion, AccordionSummary, AccordionDetails,
    List, ListItem, ListItemIcon, ListItemText, Divider, Avatar, Button
} from '@mui/material';
import {
    ExpandMore as ExpandMoreIcon,
    Science as ScienceIcon,
    School as SchoolIcon,
    Public as PublicIcon,
    MenuBook as MenuBookIcon,
    People as PeopleIcon,
    EmojiObjects as IdeaIcon,
    CheckCircle as CheckIcon,
    Star as StarIcon,
    ArrowForward as ArrowForwardIcon,
} from '@mui/icons-material';

/* ── Couleurs thème ── */
const navy = "#1a3a5c";
const accent = "#2979b8";

/* ── SVG topo background ── */
const topoBg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='700'%3E%3Cstyle%3Epath%7Bfill:none;stroke:%23bfcfdf;stroke-width:0.9;opacity:0.6%7D%3C/style%3E%3Cpath d='M-50,350 Q80,260 180,350 T430,350 T680,350 T930,350'/%3E%3Cpath d='M-50,300 Q80,210 180,300 T430,300 T680,300 T930,300'/%3E%3Cpath d='M-50,400 Q80,310 180,400 T430,400 T680,400 T930,400'/%3E%3Cpath d='M-50,250 Q100,160 200,250 T460,250 T720,250 T980,250'/%3E%3Cpath d='M-50,450 Q100,360 200,450 T460,450 T720,450 T980,450'/%3E%3Cpath d='M-50,200 Q120,110 230,200 T490,200 T750,200'/%3E%3Cpath d='M-50,500 Q120,410 230,500 T490,500 T750,500'/%3E%3C/svg%3E")`;

/* ── Titre de section réutilisable ── */
function SectionTitle({ children, light = false }) {
    return (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
            <Box sx={{
                width: 4, height: 30, borderRadius: 2, flexShrink: 0,
                background: light
                    ? "linear-gradient(180deg, #90caf9, #e3f2fd)"
                    : `linear-gradient(180deg, ${accent}, ${navy})`,
            }} />
            <Typography variant="h4" fontWeight={700}
                sx={{ color: light ? "white" : navy, letterSpacing: "-0.01em" }}>
                {children}
            </Typography>
        </Box>
    );
}

const PresentationLabPage = () => {
    const [expanded, setExpanded] = useState('panel1');
    const handleChange = (panel) => (_, isExpanded) => setExpanded(isExpanded ? panel : false);

    const missions = [
        { icon: <ScienceIcon sx={{ fontSize: 28 }} />, title: "Recherche Scientifique", description: "Conduire des recherches de pointe dans le domaine de la modélisation géologique et hydrologique", color: accent },
        { icon: <SchoolIcon sx={{ fontSize: 28 }} />, title: "Formation Doctorale", description: "Former la nouvelle génération de chercheurs et d'experts en sciences de la terre", color: "#2e7d32" },
        { icon: <PublicIcon sx={{ fontSize: 28 }} />, title: "Collaboration Internationale", description: "Développer des partenariats avec des institutions de recherche prestigieuses", color: "#ed6c02" },
        { icon: <MenuBookIcon sx={{ fontSize: 28 }} />, title: "Publication Scientifique", description: "Diffuser nos découvertes dans des revues scientifiques de renommée internationale", color: "#7b1fa2" },
    ];

    const axes = [
        { id: 'panel1', title: "Géologie Structurale et Tectonique", description: "Étude des structures géologiques et des processus tectoniques", details: ["Analyse des déformations crustales", "Modélisation des bassins sédimentaires", "Cartographie géologique numérique", "Reconstitution paléogéographique"] },
        { id: 'panel2', title: "Hydrogéologie et Ressources en Eau", description: "Gestion durable des ressources hydriques", details: ["Caractérisation des aquifères", "Modélisation des écoulements souterrains", "Qualité et pollution des eaux", "Gestion intégrée des ressources en eau"] },
        { id: 'panel3', title: "Géomatique et Télédétection", description: "Applications des technologies spatiales aux géosciences", details: ["Traitement d'images satellite", "Systèmes d'information géographique (SIG)", "Modélisation numérique du terrain", "Cartographie thématique"] },
        { id: 'panel4', title: "Géologie de l'Environnement", description: "Études des interactions entre géosphère et environnement", details: ["Évaluation des risques naturels", "Géologie des sites pollués", "Paléoclimatologie", "Géoarchéologie"] },
    ];

    const stats = [
        { number: "25+", label: "Chercheurs permanents", icon: <PeopleIcon sx={{ fontSize: 28 }} /> },
        { number: "50+", label: "Doctorants", icon: <SchoolIcon sx={{ fontSize: 28 }} /> },
        { number: "100+", label: "Publications", icon: <MenuBookIcon sx={{ fontSize: 28 }} /> },
        { number: "15+", label: "Projets de recherche", icon: <IdeaIcon sx={{ fontSize: 28 }} /> },
    ];

    const equipements = [
        "Laboratoire de pétrographie et minéralogie",
        "Station de traitement d'images satellitaires",
        "Équipements de terrain (GPS, stations totales)",
        "Logiciels de modélisation géologique (Petrel, GeoModeller)",
        "Bibliothèque spécialisée en géosciences",
        "Salle de conférence équipée",
    ];

    return (
        <Box sx={{
            backgroundColor: "#eef2f7",
            backgroundImage: topoBg,
            backgroundSize: "700px 700px",
            backgroundRepeat: "repeat",
            minHeight: "100vh",
        }}>

            {/* ══════════════════════════════════════════
                HERO BANNER avec image
            ══════════════════════════════════════════ */}
            <Box sx={{
                position: "relative",
                height: { xs: 280, md: 380 },
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
            }}>
                {/* Image de fond */}
                <Box sx={{
                    position: "absolute", inset: 0,
                    backgroundImage: "url('/travail.jpeg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    zIndex: 0,
                }} />
                {/* Overlay dégradé bleu marine */}
                <Box sx={{
                    position: "absolute", inset: 0,
                    background: `linear-gradient(120deg, rgba(13,45,74,0.88) 0%, rgba(26,58,92,0.75) 60%, rgba(41,121,184,0.5) 100%)`,
                    zIndex: 1,
                }} />
                {/* Courbes topo en overlay blanc */}
                <Box sx={{
                    position: "absolute", inset: 0, zIndex: 2,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='700'%3E%3Cstyle%3Epath%7Bfill:none;stroke:rgba(255,255,255,0.06);stroke-width:1%7D%3C/style%3E%3Cpath d='M-50,350 Q80,260 180,350 T430,350 T680,350 T930,350'/%3E%3Cpath d='M-50,250 Q100,160 200,250 T460,250 T720,250'/%3E%3Cpath d='M-50,450 Q100,360 200,450 T460,450 T720,450'/%3E%3Cpath d='M-50,150 Q140,60 260,150 T520,150'/%3E%3Cpath d='M-50,550 Q140,460 260,550 T520,550'/%3E%3C/svg%3E")`,
                    backgroundSize: "700px 700px", backgroundRepeat: "repeat",
                }} />

                <Container maxWidth="lg" sx={{ position: "relative", zIndex: 3 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                        <Box sx={{
                            width: 72, height: 72, borderRadius: 3, flexShrink: 0,
                            backgroundColor: "rgba(255,255,255,0.15)",
                            border: "2px solid rgba(255,255,255,0.3)",
                            backdropFilter: "blur(8px)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                            <ScienceIcon sx={{ fontSize: 40, color: "white" }} />
                        </Box>
                        <Box>
                            <Typography variant="caption" sx={{
                                color: "rgba(255,255,255,0.65)", letterSpacing: "0.18em",
                                textTransform: "uppercase", fontSize: "0.72rem", display: "block", mb: 0.5,
                            }}>
                                Université de Sfax · Tunisie
                            </Typography>
                            <Typography variant="h3" fontWeight={700} sx={{
                                color: "white", lineHeight: 1.15,
                                fontSize: { xs: "1.6rem", md: "2.4rem" },
                                textShadow: "0 2px 16px rgba(0,0,0,0.3)",
                            }}>
                                Laboratoire MSGH
                            </Typography>
                            <Typography variant="h6" sx={{
                                color: "rgba(255,255,255,0.8)", mt: 0.5,
                                fontSize: { xs: "0.9rem", md: "1.1rem" },
                                fontWeight: 400,
                            }}>
                                Modélisation des Systèmes Géologiques et Hydrologiques
                            </Typography>
                        </Box>
                    </Box>
                </Container>
            </Box>

            <Container maxWidth="lg" sx={{ py: 5 }}>

                {/* ══════════════════════════════════════════
                    PRÉSENTATION GÉNÉRALE + image côte à côte
                ══════════════════════════════════════════ */}
                <Paper elevation={0} sx={{
                    borderRadius: 3, mb: 4, overflow: "hidden",
                    backgroundColor: "rgba(255,255,255,0.92)",
                    border: "1px solid rgba(41,121,184,0.13)",
                    boxShadow: "0 2px 16px rgba(26,58,92,0.08)",
                }}>
                    <Grid container>
                        {/* Texte */}
                        <Grid item xs={12} md={7}>
                            <Box sx={{ p: { xs: 3, md: 5 } }}>
                                <SectionTitle>Présentation du Laboratoire</SectionTitle>

                                <Typography variant="body1" paragraph sx={{ lineHeight: 1.85, color: "#4a6070", fontSize: "0.95rem" }}>
                                    Le <strong style={{ color: navy }}>Laboratoire de Modélisation des Systèmes Géologiques et Hydrologiques (MSGH)</strong> est une unité de recherche rattachée à l'Université de Sfax, créée en 2016. Notre laboratoire s'est imposé comme un acteur majeur dans le domaine des géosciences en Tunisie et dans la région méditerranéenne.
                                </Typography>
                                <Typography variant="body1" paragraph sx={{ lineHeight: 1.85, color: "#4a6070", fontSize: "0.95rem" }}>
                                    Nos travaux de recherche s'articulent autour de la compréhension et de la modélisation des processus géologiques et hydrologiques, combinant observations de terrain, analyses en laboratoire et modélisation numérique avancée.
                                </Typography>
                                <Typography variant="body1" sx={{ lineHeight: 1.85, color: "#4a6070", fontSize: "0.95rem" }}>
                                    Le laboratoire accueille une communauté dynamique de chercheurs permanents, doctorants et chercheurs associés, tous animés par la passion de la découverte scientifique.
                                </Typography>
                            </Box>
                        </Grid>

                        {/* Image */}
                        <Grid item xs={12} md={5}>
                            <Box sx={{
                                height: { xs: 220, md: "100%" },
                                minHeight: { md: 340 },
                                position: "relative",
                                overflow: "hidden",
                            }}>
                                <Box sx={{
                                    position: "absolute", inset: 0,
                                    backgroundImage: "url('/nature.jpg')",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                }} />
                                {/* Overlay dégradé gauche pour fondu */}
                                <Box sx={{
                                    position: "absolute", inset: 0,
                                    background: { xs: "linear-gradient(to bottom, transparent 60%, rgba(255,255,255,0.95))", md: "linear-gradient(to right, rgba(255,255,255,0.6), transparent)" },
                                }} />
                            </Box>
                        </Grid>
                    </Grid>
                </Paper>

                {/* ── Statistiques ── */}
                <Grid container spacing={2.5} sx={{ mb: 4 }}>
                    {stats.map((stat, i) => (
                        <Grid item xs={6} md={3} key={i}>
                            <Card elevation={0} sx={{
                                textAlign: "center", borderRadius: 3,
                                backgroundColor: "rgba(255,255,255,0.92)",
                                border: "1px solid rgba(41,121,184,0.13)",
                                boxShadow: "0 2px 12px rgba(26,58,92,0.07)",
                                transition: "all 0.25s ease",
                                "&:hover": {
                                    borderColor: `rgba(41,121,184,0.4)`,
                                    transform: "translateY(-3px)",
                                    boxShadow: "0 6px 24px rgba(26,58,92,0.13)",
                                },
                            }}>
                                <CardContent sx={{ py: 3 }}>
                                    <Box sx={{
                                        width: 48, height: 48, borderRadius: 2, mx: "auto", mb: 1.5,
                                        backgroundColor: "rgba(41,121,184,0.1)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        color: accent,
                                    }}>
                                        {stat.icon}
                                    </Box>
                                    <Typography variant="h3" fontWeight={800} sx={{ color: navy, fontSize: "2rem" }}>
                                        {stat.number}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: "#607d9a", mt: 0.5, fontSize: "0.8rem" }}>
                                        {stat.label}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {/* ══════════════════════════════════════════
                    NOS MISSIONS
                ══════════════════════════════════════════ */}
                <Box sx={{ mb: 4 }}>
                    <SectionTitle>Nos Missions</SectionTitle>
                    <Grid container spacing={2.5}>
                        {missions.map((mission, i) => (
                            <Grid item xs={12} md={6} key={i}>
                                <Card elevation={0} sx={{
                                    height: "100%", borderRadius: 3,
                                    backgroundColor: "rgba(255,255,255,0.92)",
                                    border: "1px solid rgba(41,121,184,0.13)",
                                    boxShadow: "0 2px 12px rgba(26,58,92,0.07)",
                                    transition: "all 0.25s ease",
                                    "&:hover": {
                                        borderColor: `${mission.color}55`,
                                        transform: "translateY(-3px)",
                                        boxShadow: "0 6px 24px rgba(26,58,92,0.12)",
                                    },
                                }}>
                                    <CardContent sx={{ p: 3 }}>
                                        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                                            <Box sx={{
                                                width: 48, height: 48, borderRadius: 2, flexShrink: 0,
                                                backgroundColor: `${mission.color}18`,
                                                display: "flex", alignItems: "center", justifyContent: "center",
                                                color: mission.color,
                                            }}>
                                                {mission.icon}
                                            </Box>
                                            <Box>
                                                <Typography fontWeight={700} sx={{ color: navy, mb: 0.5, fontSize: "0.97rem" }}>
                                                    {mission.title}
                                                </Typography>
                                                <Typography variant="body2" sx={{ color: "#607d9a", lineHeight: 1.65, fontSize: "0.83rem" }}>
                                                    {mission.description}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ══════════════════════════════════════════
                    AXES DE RECHERCHE — fond bleu marine
                ══════════════════════════════════════════ */}
                <Box sx={{
                    position: "relative", borderRadius: 3, overflow: "hidden",
                    mb: 4,
                    background: `linear-gradient(160deg, ${navy} 0%, #0d2d4a 100%)`,
                    boxShadow: "0 4px 24px rgba(26,58,92,0.18)",
                }}>
                    {/* Topo overlay */}
                    <Box sx={{
                        position: "absolute", inset: 0, zIndex: 0,
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='700'%3E%3Cstyle%3Epath%7Bfill:none;stroke:rgba(255,255,255,0.05);stroke-width:1%7D%3C/style%3E%3Cpath d='M-50,350 Q80,260 180,350 T430,350 T680,350 T930,350'/%3E%3Cpath d='M-50,250 Q100,160 200,250 T460,250 T720,250'/%3E%3Cpath d='M-50,450 Q100,360 200,450 T460,450 T720,450'/%3E%3C/svg%3E")`,
                        backgroundSize: "700px 700px", backgroundRepeat: "repeat",
                    }} />

                    <Box sx={{ position: "relative", zIndex: 1, p: { xs: 3, md: 5 } }}>
                        <SectionTitle light>Axes de Recherche</SectionTitle>

                        {axes.map((axe) => (
                            <Accordion
                                key={axe.id}
                                expanded={expanded === axe.id}
                                onChange={handleChange(axe.id)}
                                elevation={0}
                                sx={{
                                    mb: 1.5,
                                    borderRadius: "10px !important",
                                    overflow: "hidden",
                                    backgroundColor: expanded === axe.id
                                        ? "rgba(255,255,255,0.12)"
                                        : "rgba(255,255,255,0.06)",
                                    border: expanded === axe.id
                                        ? "1px solid rgba(255,255,255,0.25)"
                                        : "1px solid rgba(255,255,255,0.1)",
                                    transition: "all 0.25s ease",
                                    "&:before": { display: "none" },
                                    "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
                                }}
                            >
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon sx={{ color: "white" }} />}
                                    sx={{ py: 0.5 }}
                                >
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                        <StarIcon sx={{ color: "#90caf9", fontSize: 20, flexShrink: 0 }} />
                                        <Box>
                                            <Typography fontWeight={700} sx={{ color: "white", fontSize: "0.97rem" }}>
                                                {axe.title}
                                            </Typography>
                                            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.55)", fontSize: "0.8rem" }}>
                                                {axe.description}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </AccordionSummary>
                                <AccordionDetails sx={{ pt: 0, pb: 2 }}>
                                    <Divider sx={{ borderColor: "rgba(255,255,255,0.1)", mb: 1.5 }} />
                                    <List dense>
                                        {axe.details.map((detail, idx) => (
                                            <ListItem key={idx} sx={{ py: 0.4 }}>
                                                <ListItemIcon sx={{ minWidth: 32 }}>
                                                    <CheckIcon sx={{ color: "#81c784", fontSize: 17 }} />
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={detail}
                                                    primaryTypographyProps={{ variant: "body2", sx: { color: "rgba(255,255,255,0.8)", fontSize: "0.83rem" } }}
                                                />
                                            </ListItem>
                                        ))}
                                    </List>
                                </AccordionDetails>
                            </Accordion>
                        ))}
                    </Box>
                </Box>

                {/* ══════════════════════════════════════════
                    ÉQUIPEMENTS + image côte à côte
                ══════════════════════════════════════════ */}
                <Paper elevation={0} sx={{
                    borderRadius: 3, overflow: "hidden",
                    backgroundColor: "rgba(255,255,255,0.92)",
                    border: "1px solid rgba(41,121,184,0.13)",
                    boxShadow: "0 2px 16px rgba(26,58,92,0.08)",
                }}>
                    <Grid container>
                        {/* Image */}
                        <Grid item xs={12} md={4}>
                            <Box sx={{
                                height: { xs: 200, md: "100%" },
                                minHeight: { md: 380 },
                                position: "relative", overflow: "hidden",
                            }}>
                                <Box sx={{
                                    position: "absolute", inset: 0,
                                    backgroundImage: "url('/eau.jpg')",
                                    backgroundSize: "cover", backgroundPosition: "center",
                                }} />
                                <Box sx={{
                                    position: "absolute", inset: 0,
                                    background: { xs: "linear-gradient(to bottom, transparent 50%, rgba(255,255,255,0.95))", md: "linear-gradient(to left, rgba(255,255,255,0.5), transparent)" },
                                }} />
                            </Box>
                        </Grid>

                        {/* Contenu */}
                        <Grid item xs={12} md={8}>
                            <Box sx={{ p: { xs: 3, md: 5 } }}>
                                <SectionTitle>Équipements et Infrastructures</SectionTitle>

                                <Grid container spacing={1.5} sx={{ mb: 4 }}>
                                    {equipements.map((eq, i) => (
                                        <Grid item xs={12} sm={6} key={i}>
                                            <Box sx={{
                                                display: "flex", alignItems: "center", gap: 1.5,
                                                p: 1.5, borderRadius: 2,
                                                backgroundColor: "rgba(41,121,184,0.05)",
                                                border: "1px solid rgba(41,121,184,0.1)",
                                                transition: "all 0.2s ease",
                                                "&:hover": {
                                                    backgroundColor: "rgba(41,121,184,0.1)",
                                                    borderColor: `rgba(41,121,184,0.3)`,
                                                },
                                            }}>
                                                <CheckIcon sx={{ color: accent, fontSize: 18, flexShrink: 0 }} />
                                                <Typography variant="body2" sx={{ color: navy, fontSize: "0.83rem", fontWeight: 500 }}>
                                                    {eq}
                                                </Typography>
                                            </Box>
                                        </Grid>
                                    ))}
                                </Grid>

                                <Button
                                    component={Link}
                                    to="/articles"
                                    variant="contained"
                                    size="large"
                                    endIcon={<ArrowForwardIcon />}
                                    sx={{
                                        textTransform: "none", fontWeight: 600, borderRadius: 2,
                                        backgroundColor: navy, px: 3, py: 1.2,
                                        "&:hover": { backgroundColor: "#1e4976" },
                                        boxShadow: "none",
                                    }}
                                >
                                    Découvrir nos publications
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </Paper>

            </Container>
        </Box>
    );
};

export default PresentationLabPage;