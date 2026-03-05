import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { projects, articles } from '../services/api';
import axios from "axios";
import {
    Container, Box, Typography, Button, Card,
    CardContent, CardActions, CardMedia, Paper, TextField, MenuItem
} from '@mui/material';
import {
    ArrowForward as ArrowForwardIcon,
    Science as ScienceIcon,
    Article as ArticleIcon,
    CalendarToday as CalendarIcon,
    ChevronLeft as ChevronLeftIcon,
    ChevronRight as ChevronRightIcon,
} from '@mui/icons-material';

/* ── couleurs thème ── */
const navy  = "#1a3a5c";
const accent = "#2979b8";

/* ── SVG topo background ── */
const topoBg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='700'%3E%3Cstyle%3Epath%7Bfill:none;stroke:%23bfcfdf;stroke-width:0.9;opacity:0.6%7D%3C/style%3E%3Cpath d='M-50,350 Q80,260 180,350 T430,350 T680,350 T930,350'/%3E%3Cpath d='M-50,300 Q80,210 180,300 T430,300 T680,300 T930,300'/%3E%3Cpath d='M-50,400 Q80,310 180,400 T430,400 T680,400 T930,400'/%3E%3Cpath d='M-50,250 Q100,160 200,250 T460,250 T720,250 T980,250'/%3E%3Cpath d='M-50,450 Q100,360 200,450 T460,450 T720,450 T980,450'/%3E%3Cpath d='M-50,200 Q120,110 230,200 T490,200 T750,200'/%3E%3Cpath d='M-50,500 Q120,410 230,500 T490,500 T750,500'/%3E%3Cpath d='M-50,150 Q140,60 260,150 T520,150 T780,150'/%3E%3Cpath d='M-50,550 Q140,460 260,550 T520,550 T780,550'/%3E%3Cpath d='M-50,100 Q160,10 290,100 T560,100 T830,100'/%3E%3Cpath d='M-50,600 Q160,510 290,600 T560,600 T830,600'/%3E%3C/svg%3E")`;

/* ── En-tête de section ── */
function SectionHeader({ title, linkTo, linkLabel }) {
    return (
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Box sx={{ width: 4, height: 32, borderRadius: 2, flexShrink: 0, background: `linear-gradient(180deg, ${accent}, ${navy})` }} />
                <Typography variant="h4" fontWeight={700} sx={{ color: navy, letterSpacing: "-0.01em" }}>{title}</Typography>
            </Box>
            <Button component={Link} to={linkTo}
                endIcon={<ArrowForwardIcon sx={{ fontSize: "16px !important" }} />}
                sx={{
                    textTransform: "none", fontWeight: 600, color: navy, fontSize: "0.85rem",
                    px: 2, py: 0.8, borderRadius: 2, border: `1px solid rgba(26,58,92,0.2)`,
                    backgroundColor: "rgba(255,255,255,0.7)",
                    "&:hover": { backgroundColor: navy, color: "#fff", borderColor: navy },
                    transition: "all 0.22s ease",
                }}>
                {linkLabel}
            </Button>
        </Box>
    );
}

/* ══════════════════════════════════════════
   CARROUSEL HORIZONTAL
══════════════════════════════════════════ */
function ProjectCarousel({ items }) {
    const trackRef = useRef(null);
    const timerRef = useRef(null);
    const isDragging = useRef(false);
    const startX   = useRef(0);
    const startScroll = useRef(0);

    const CARD_W = 340;
    const GAP    = 24;
    const STEP   = CARD_W + GAP;

    const scrollBy = (dir) => {
        if (!trackRef.current) return;
        trackRef.current.scrollBy({ left: dir * STEP, behavior: "smooth" });
    };

    const startAuto = () => {
        timerRef.current = setInterval(() => {
            if (!trackRef.current) return;
            const { scrollLeft, scrollWidth, clientWidth } = trackRef.current;
            if (scrollLeft + clientWidth >= scrollWidth - 4) {
                trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
            } else {
                trackRef.current.scrollBy({ left: STEP, behavior: "smooth" });
            }
        }, 3000);
    };

    const stopAuto = () => clearInterval(timerRef.current);

    useEffect(() => {
        startAuto();
        return stopAuto;
    }, [items]);

    if (!items.length) return null;

    /* bouton flèche */
    const ArrowBtn = ({ dir }) => (
        <Box onClick={() => scrollBy(dir)} sx={{
            position: "absolute",
            left: dir === -1 ? -18 : "auto",
            right: dir === 1 ? -18 : "auto",
            top: "45%", transform: "translateY(-50%)", zIndex: 2,
            width: 36, height: 36, borderRadius: "50%",
            backgroundColor: "white",
            border: `1px solid rgba(41,121,184,0.2)`,
            boxShadow: "0 2px 10px rgba(26,58,92,0.14)",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", transition: "all 0.2s ease",
            "&:hover": { backgroundColor: navy, "& svg": { color: "white" } },
        }}>
            {dir === -1
                ? <ChevronLeftIcon sx={{ color: navy, fontSize: 20 }} />
                : <ChevronRightIcon sx={{ color: navy, fontSize: 20 }} />
            }
        </Box>
    );

    return (
        <Box sx={{ position: "relative" }}>
            <ArrowBtn dir={-1} />

            {/* Piste */}
            <Box
                ref={trackRef}
                onMouseEnter={stopAuto}
                onMouseLeave={() => { isDragging.current = false; startAuto(); }}
                onMouseDown={(e) => {
                    isDragging.current = true;
                    startX.current = e.pageX;
                    startScroll.current = trackRef.current.scrollLeft;
                    trackRef.current.style.cursor = "grabbing";
                }}
                onMouseMove={(e) => {
                    if (!isDragging.current) return;
                    const dx = e.pageX - startX.current;
                    trackRef.current.scrollLeft = startScroll.current - dx;
                }}
                onMouseUp={() => { isDragging.current = false; trackRef.current.style.cursor = "grab"; }}
                sx={{
                    display: "flex", gap: `${GAP}px`,
                    overflowX: "auto", scrollSnapType: "x mandatory",
                    pb: 1.5, cursor: "grab",
                    "&::-webkit-scrollbar": { display: "none" },
                    msOverflowStyle: "none", scrollbarWidth: "none",
                }}
            >
                {items.map((project) => (
                    <Box key={project.id} sx={{ minWidth: CARD_W, maxWidth: CARD_W, scrollSnapAlign: "start", flexShrink: 0 }}>
                        {/* ── Carte (design identique) ── */}
                        <Card elevation={0} sx={{
                            height: "100%", display: "flex", flexDirection: "column",
                            borderRadius: 3,
                            backgroundColor: "rgba(255,255,255,0.92)",
                            border: "1px solid rgba(41,121,184,0.13)",
                            boxShadow: "0 2px 12px rgba(26,58,92,0.07)",
                            overflow: "hidden", transition: "all 0.28s ease",
                            "&:hover": {
                                boxShadow: "0 8px 30px rgba(26,58,92,0.16)",
                                borderColor: "rgba(41,121,184,0.35)",
                                transform: "translateY(-4px)",
                            },
                        }}>
                            <Box sx={{ position: "relative", height: 160, overflow: "hidden" }}>
                                <CardMedia component="img" height="160" image="/geologique.png" alt={project.name}
                                    sx={{ objectFit: "cover", transition: "transform 0.4s ease", ".MuiCard-root:hover &": { transform: "scale(1.05)" } }} />
                                <Box sx={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.95))" }} />
                            </Box>

                            <CardContent sx={{ flexGrow: 1, pt: 1.5, pb: 1 }}>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.2 }}>
                                    <Box sx={{ width: 28, height: 28, borderRadius: 1.5, flexShrink: 0, backgroundColor: "rgba(41,121,184,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                        <ScienceIcon sx={{ fontSize: 15, color: accent }} />
                                    </Box>
                                    <Typography variant="caption" sx={{ color: accent, fontWeight: 600, fontSize: "0.72rem" }}>Projet scientifique</Typography>
                                </Box>
                                <Typography variant="h6" fontWeight={700} gutterBottom sx={{ color: navy, fontSize: "0.97rem", lineHeight: 1.35 }}>
                                    {project.name}
                                </Typography>
                                <Typography variant="body2" sx={{ color: "#607d9a", fontSize: "0.82rem", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                                    {project.description}
                                </Typography>
                            </CardContent>

                            <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
                                <Button component={Link} to={`/projects/${project.id}`}
                                    endIcon={<ArrowForwardIcon sx={{ fontSize: "14px !important" }} />}
                                    sx={{ textTransform: "none", fontWeight: 600, fontSize: "0.82rem", color: navy, px: 1.5, py: 0.7, borderRadius: 2, backgroundColor: "rgba(26,58,92,0.07)", "&:hover": { backgroundColor: navy, color: "#fff" }, transition: "all 0.2s ease" }}>
                                    Détails du projet
                                </Button>
                            </CardActions>
                        </Card>
                    </Box>
                ))}
            </Box>

            <ArrowBtn dir={1} />

            {/* Points indicateurs */}
            <Box sx={{ display: "flex", justifyContent: "center", gap: 0.8, mt: 2 }}>
                {items.map((_, i) => (
                    <Box key={i}
                        onClick={() => trackRef.current?.scrollTo({ left: i * STEP, behavior: "smooth" })}
                        sx={{
                            width: 7, height: 7, borderRadius: "50%", cursor: "pointer",
                            backgroundColor: `rgba(41,121,184,0.3)`,
                            transition: "all 0.2s",
                            "&:hover": { backgroundColor: accent, transform: "scale(1.4)" },
                        }}
                    />
                ))}
            </Box>
        </Box>
    );
}

/* ══════════════════════════════════════════
   PAGE PRINCIPALE
══════════════════════════════════════════ */
export default function Home() {
    const [recentProjects, setRecentProjects] = useState([]);
    const [recentArticles, setRecentArticles] = useState([]);
    const images = ["/geologique.png", "/nature.jpg", "/eau.jpg"];
    const [index, setIndex] = useState(0);
    const [formData, setFormData] = useState({
        nom: "", prenom: "", email: "", telephone: "",
        ville: "", pays: "", destinataire: "", sujet: "", message: ""
    });

    useEffect(() => {
        fetchData();
        const interval = setInterval(() => setIndex(prev => (prev + 1) % images.length), 5000);
        return () => clearInterval(interval);
    }, []);

    const fetchData = async () => {
        try {
            const [projectsRes, articlesRes] = await Promise.all([projects.getAll(), articles.getAll()]);
            const apiProjects = projectsRes.data.data || projectsRes.data;
            setRecentProjects(Array.isArray(apiProjects) ? apiProjects : []);
            setRecentArticles(articlesRes.data.slice(0, 3));
        } catch (error) { console.error(error); }
    };

    const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://backend_labo.test/api/contact", formData);
            alert("Message envoyé !");
            setFormData({ nom: "", prenom: "", email: "", telephone: "", ville: "", pays: "", destinataire: "", sujet: "", message: "" });
        } catch (error) { console.error(error); alert("Erreur d'envoi"); }
    };

    return (
        <Box>

            {/* ═══════════ HERO ═══════════ */}
            <Box sx={{ position: "relative", height: "90vh", minHeight: 500, display: "flex", alignItems: "center", color: "white", overflow: "hidden" }}>
                <Box sx={{ position: "absolute", inset: 0, backgroundImage: `url(${images[index]})`, backgroundSize: "cover", backgroundPosition: "center", zIndex: 0 }} />
                <Box key={index} sx={{ position: "absolute", inset: 0, backgroundImage: `url(${images[(index + 1) % images.length]})`, backgroundSize: "cover", backgroundPosition: "center", animation: "fadeIn 5s linear forwards", "@keyframes fadeIn": { from: { opacity: 0 }, to: { opacity: 1 } }, zIndex: 1 }} />
                <Container sx={{ position: "relative", zIndex: 2 }}>
                    <Typography variant="h2" fontWeight="bold" gutterBottom sx={{ textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}>
                        Laboratoire de modélisation des systèmes Géologique et Hydrologique
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 4, textShadow: "0 2px 10px rgba(0,0,0,0.6)" }}>
                        Recherche scientifique en géologie et hydrologie
                    </Typography>
                    <Button component={Link} to="/projects" variant="contained" size="large">Découvrir nos projets</Button>
                </Container>
            </Box>

            {/* ═══════════ PROJETS — carrousel ═══════════ */}
            <Box sx={{ backgroundColor: "#eef2f7", backgroundImage: topoBg, backgroundSize: "700px 700px", backgroundRepeat: "repeat", py: 9 }}>
                <Container maxWidth="lg">
                    <SectionHeader title="Projets de recherche" linkTo="/projects" linkLabel="Tous les projets" />
                    <Box sx={{ px: 2.5 }}>
                        <ProjectCarousel items={recentProjects} />
                    </Box>
                </Container>
            </Box>

            {/* ═══════════ ARTICLES ═══════════ */}
            <Box sx={{ position: "relative", background: `linear-gradient(160deg, ${navy} 0%, #0d2d4a 100%)`, py: 9, overflow: "hidden" }}>
                <Box sx={{ position: "absolute", inset: 0, zIndex: 0, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='700'%3E%3Cstyle%3Epath%7Bfill:none;stroke:rgba(255,255,255,0.07);stroke-width:1%7D%3C/style%3E%3Cpath d='M-50,350 Q80,260 180,350 T430,350 T680,350 T930,350'/%3E%3Cpath d='M-50,300 Q80,210 180,300 T430,300 T680,300 T930,300'/%3E%3Cpath d='M-50,400 Q80,310 180,400 T430,400 T680,400 T930,400'/%3E%3C/svg%3E")`, backgroundSize: "700px 700px", backgroundRepeat: "repeat" }} />
                <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", mb: 4 }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                            <Box sx={{ width: 4, height: 32, borderRadius: 2, flexShrink: 0, background: "linear-gradient(180deg, #64b5f6, #e3f2fd)" }} />
                            <Typography variant="h4" fontWeight={700} sx={{ color: "white", letterSpacing: "-0.01em" }}>Publications récentes</Typography>
                        </Box>
                        <Button component={Link} to="/articles" endIcon={<ArrowForwardIcon sx={{ fontSize: "16px !important" }} />}
                            sx={{ textTransform: "none", fontWeight: 600, fontSize: "0.85rem", color: "white", px: 2, py: 0.8, borderRadius: 2, border: "1px solid rgba(255,255,255,0.3)", backgroundColor: "rgba(255,255,255,0.08)", "&:hover": { backgroundColor: "rgba(255,255,255,0.18)", borderColor: "white" }, transition: "all 0.22s ease" }}>
                            Toutes les publications
                        </Button>
                    </Box>

                    <Box sx={{ display: "flex", gap: 3, flexWrap: { xs: "wrap", md: "nowrap" } }}>
                        {recentArticles.map((article) => (
                            <Card key={article.id} elevation={0} sx={{ flex: 1, minWidth: { xs: "100%", md: 0 }, display: "flex", flexDirection: "column", borderRadius: 3, backgroundColor: "rgba(255,255,255,0.07)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.13)", transition: "all 0.28s ease", "&:hover": { backgroundColor: "rgba(255,255,255,0.12)", borderColor: "rgba(255,255,255,0.3)", transform: "translateY(-4px)", boxShadow: "0 8px 30px rgba(0,0,0,0.25)" } }}>
                                <Box sx={{ height: 4, borderRadius: "12px 12px 0 0", background: "linear-gradient(90deg, #64b5f6, #e3f2fd)" }} />
                                <CardContent sx={{ flexGrow: 1, pt: 2.5, pb: 1 }}>
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                                        <Box sx={{ width: 28, height: 28, borderRadius: 1.5, flexShrink: 0, backgroundColor: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <ArticleIcon sx={{ fontSize: 15, color: "#90caf9" }} />
                                        </Box>
                                        <Typography variant="caption" sx={{ color: "#90caf9", fontWeight: 600, fontSize: "0.72rem" }}>Publication scientifique</Typography>
                                    </Box>
                                    <Typography variant="h6" fontWeight={700} gutterBottom sx={{ color: "white", fontSize: "0.97rem", lineHeight: 1.35 }}>{article.title}</Typography>
                                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.65)", fontSize: "0.82rem", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                                        {article.content?.substring(0, 150)}...
                                    </Typography>
                                </CardContent>
                                <CardActions sx={{ px: 2, pb: 2, pt: 0, justifyContent: "space-between", alignItems: "center" }}>
                                    {article.published_at && (
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
                                            <CalendarIcon sx={{ fontSize: 13, color: "rgba(255,255,255,0.45)" }} />
                                            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)", fontSize: "0.72rem" }}>
                                                {new Date(article.published_at).toLocaleDateString("fr-FR", { year: "numeric", month: "short" })}
                                            </Typography>
                                        </Box>
                                    )}
                                    <Button component={Link} to={`/articles/${article.id}`} endIcon={<ArrowForwardIcon sx={{ fontSize: "14px !important" }} />}
                                        sx={{ textTransform: "none", fontWeight: 600, fontSize: "0.82rem", color: "white", px: 1.5, py: 0.6, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", "&:hover": { backgroundColor: "white", color: navy }, transition: "all 0.2s ease" }}>
                                        Lire
                                    </Button>
                                </CardActions>
                            </Card>
                        ))}
                    </Box>
                </Container>
            </Box>

            {/* ═══════════ CONTACT ═══════════ */}
            <Box sx={{ py: 10, position: "relative", backgroundImage: "url('/creative.jpeg')", backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed" }}>
                <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(30,60,114,0.85), rgba(42,82,152,0.85))" }} />
                <Container maxWidth="md" sx={{ position: "relative", zIndex: 2 }}>
                    <Paper sx={{ p: 6, borderRadius: 3 }}>
                        <Typography variant="h4" fontWeight="bold" gutterBottom>Contactez-nous</Typography>
                        <Box component="form" onSubmit={handleSubmit} sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
                            <TextField label="Nom" name="nom" value={formData.nom} onChange={handleChange} required />
                            <TextField label="Prénom" name="prenom" value={formData.prenom} onChange={handleChange} required />
                            <TextField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} sx={{ gridColumn: "span 2" }} required />
                            <TextField select label="Destinataire" name="destinataire" value={formData.destinataire} onChange={handleChange} required>
                                <MenuItem value="Administration">Administration</MenuItem>
                                <MenuItem value="Direction">Direction</MenuItem>
                                <MenuItem value="Recherche">Recherche</MenuItem>
                            </TextField>
                            <TextField label="Sujet" name="sujet" value={formData.sujet} onChange={handleChange} sx={{ gridColumn: "span 2" }} />
                            <TextField label="Message" name="message" value={formData.message} onChange={handleChange} multiline rows={4} sx={{ gridColumn: "span 2" }} required />
                            <Button type="submit" variant="contained" size="large">Envoyer</Button>
                        </Box>
                    </Paper>
                </Container>
            </Box>

        </Box>
    );
}