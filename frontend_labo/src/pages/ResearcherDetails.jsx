import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {
    Box,
    Typography,
    Container,
    Avatar,
    Chip,
    Divider,
    Button,
    CircularProgress,
    Paper,
} from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import BadgeIcon from "@mui/icons-material/Badge";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PersonIcon from "@mui/icons-material/Person";

/* ── Thème ── */
const navy = "#1a3a5c";
const accent = "#2979b8";

/* ── SVG topo background ── */
const topoBg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='700'%3E%3Cstyle%3Epath%7Bfill:none;stroke:%23bfcfdf;stroke-width:0.9;opacity:0.6%7D%3C/style%3E%3Cpath d='M-50,350 Q80,260 180,350 T430,350 T680,350 T930,350'/%3E%3Cpath d='M-50,300 Q80,210 180,300 T430,300 T680,300 T930,300'/%3E%3Cpath d='M-50,400 Q80,310 180,400 T430,400 T680,400 T930,400'/%3E%3Cpath d='M-50,250 Q100,160 200,250 T460,250 T720,250 T980,250'/%3E%3Cpath d='M-50,450 Q100,360 200,450 T460,450 T720,450 T980,450'/%3E%3Cpath d='M-50,200 Q120,110 230,200 T490,200 T750,200'/%3E%3Cpath d='M-50,500 Q120,410 230,500 T490,500 T750,500'/%3E%3Cpath d='M-50,150 Q140,60 260,150 T520,150 T780,150'/%3E%3Cpath d='M-50,550 Q140,460 260,550 T520,550 T780,550'/%3E%3Cpath d='M-50,100 Q160,10 290,100 T560,100 T830,100'/%3E%3Cpath d='M-50,600 Q160,510 290,600 T560,600 T830,600'/%3E%3C/svg%3E")`;

/* ── Ligne d'info réutilisable ── */
function InfoRow({ icon, label, value }) {
    if (!value) return null;
    return (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, py: 1.1 }}>
            <Box
                sx={{
                    width: 34,
                    height: 34,
                    borderRadius: 2,
                    backgroundColor: "rgba(41,121,184,0.10)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                }}
            >
                {icon}
            </Box>
            <Box>
                <Typography sx={{ fontSize: "0.72rem", color: "#8fa8c0", fontWeight: 600, lineHeight: 1 }}>
                    {label}
                </Typography>
                <Typography sx={{ fontSize: "0.92rem", color: navy, fontWeight: 500, mt: 0.3 }}>
                    {value}
                </Typography>
            </Box>
        </Box>
    );
}

export default function ResearcherDetails() {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios
            .get(`http://backend_labo.test/api/researchers/${id}`)
            .then(res => setUser(res.data))
            .finally(() => setLoading(false));
    }, [id]);

    /* ── Chargement ── */
    if (loading) {
        return (
            <Box
                sx={{
                    minHeight: "100vh",
                    backgroundColor: "#eef2f7",
                    backgroundImage: topoBg,
                    backgroundSize: "700px 700px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <CircularProgress sx={{ color: accent }} />
            </Box>
        );
    }

    if (!user) return null;

    const fullName = `${user.first_name} ${user.last_name}`;
    const initials = `${user.first_name?.[0] || ""}${user.last_name?.[0] || ""}`;
    const avatarSrc =
        user.image_url ||
        (user.image ? `http://backend_labo.test/storage/${user.image}` : undefined);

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
            <Container maxWidth="md">

                {/* ── Bouton retour ── */}
                <Button
                    component={Link}
                    to="/chercheurs"
                    startIcon={<ArrowBackIcon />}
                    sx={{
                        mb: 3,
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: "0.85rem",
                        color: navy,
                        px: 1.5,
                        py: 0.7,
                        borderRadius: 2,
                        backgroundColor: "rgba(26,58,92,0.07)",
                        "&:hover": { backgroundColor: navy, color: "#fff" },
                        transition: "all 0.2s ease",
                    }}
                >
                    Retour aux chercheurs
                </Button>

                {/* ── En-tête ── */}
                <Box sx={{ mb: 3 }}>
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
                            Fiche chercheur
                        </Typography>
                    </Box>
                </Box>

                {/* ── Carte principale ── */}
                <Paper
                    elevation={0}
                    sx={{
                        borderRadius: 3,
                        overflow: "hidden",
                        backgroundColor: "rgba(255,255,255,0.92)",
                        border: "1px solid rgba(41,121,184,0.13)",
                        boxShadow: "0 2px 16px rgba(26,58,92,0.08)",
                    }}
                >
                    {/* Bandeau gradient — identique aux cartes liste */}
                    <Box
                        sx={{
                            height: 5,
                            background: `linear-gradient(90deg, ${accent}, ${navy})`,
                        }}
                    />

                    {/* Contenu */}
                    <Box sx={{ p: { xs: 3, sm: 4 } }}>

                        {/* ── Identité hero ── */}
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 3,
                                mb: 3,
                                flexWrap: "wrap",
                            }}
                        >
                            <Avatar
                                src={avatarSrc}
                                alt={fullName}
                                sx={{
                                    width: 100,
                                    height: 100,
                                    border: `3px solid ${accent}`,
                                    bgcolor: accent,
                                    fontSize: "2.2rem",
                                    fontWeight: 700,
                                    flexShrink: 0,
                                }}
                            >
                                {initials}
                            </Avatar>

                            <Box>
                                <Typography
                                    variant="h5"
                                    fontWeight={700}
                                    sx={{ color: navy, lineHeight: 1.2, mb: 0.8 }}
                                >
                                    {fullName}
                                </Typography>

                                {user.grade && (
                                    <Chip
                                        label={user.grade}
                                        size="small"
                                        sx={{
                                            backgroundColor: "#e3eaf2",
                                            color: navy,
                                            fontWeight: 600,
                                            fontSize: "0.75rem",
                                            height: 24,
                                            borderRadius: 1.5,
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>

                        <Divider sx={{ borderColor: "rgba(41,121,184,0.12)", mb: 2.5 }} />

                        {/* ── Informations de contact ── */}
                        <Typography
                            sx={{
                                fontSize: "0.72rem",
                                fontWeight: 700,
                                color: accent,
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                                mb: 1,
                            }}
                        >
                            Informations
                        </Typography>

                        <InfoRow
                            icon={<PersonIcon sx={{ fontSize: 17, color: accent }} />}
                            label="Prénom"
                            value={user.first_name}
                        />
                        <InfoRow
                            icon={<PersonIcon sx={{ fontSize: 17, color: accent }} />}
                            label="Nom"
                            value={user.last_name}
                        />
                        <InfoRow
                            icon={<BadgeIcon sx={{ fontSize: 17, color: accent }} />}
                            label="Grade"
                            value={user.grade}
                        />
                        <InfoRow
                            icon={<EmailIcon sx={{ fontSize: 17, color: accent }} />}
                            label="Email"
                            value={user.email}
                        />
                        <InfoRow
                            icon={<PhoneIcon sx={{ fontSize: 17, color: accent }} />}
                            label="Téléphone"
                            value={user.phone}
                        />
                        <InfoRow
                            icon={<SchoolIcon sx={{ fontSize: 17, color: accent }} />}
                            label="Université"
                            value={user.university}
                        />

                    </Box>
                </Paper>

            </Container>
        </Box>
    );
}