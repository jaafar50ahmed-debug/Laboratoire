import { useEffect, useState, useMemo } from "react";
import api from "../services/api";
import {
    Container,
    Grid,
    Card,
    Typography,
    Button,
    Box,
    CircularProgress,
    Alert,
    TextField,
    InputAdornment,
    IconButton,
    Paper,
    FormControl,
    Select,
    MenuItem,
    Pagination,
} from "@mui/material";
import { Link } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import SchoolIcon from "@mui/icons-material/School";

export default function ResearchersPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    const [selectedUniversity, setSelectedUniversity] = useState("all");
    const [sortOrder, setSortOrder] = useState("az");

    const [page, setPage] = useState(1);
    const usersPerPage = 4;

    useEffect(() => { fetchResearchers(); }, []);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedSearch(searchTerm), 300);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    const fetchResearchers = async () => {
        try {
            setLoading(true);
            const response = await api.get("/researchers");
            setUsers(response.data);
            setError(null);
        } catch (err) {
            setError(err.response?.data?.message || "Erreur lors du chargement des chercheurs");
        } finally {
            setLoading(false);
        }
    };

    const universities = ["all", ...new Set(users.map(u => u.university).filter(Boolean))];

    const filteredUsers = useMemo(() => {
        let filtered = users.filter(user =>
            `${user.first_name} ${user.last_name} ${user.email}`
                .toLowerCase()
                .includes(debouncedSearch.toLowerCase())
        );
        if (selectedUniversity !== "all") {
            filtered = filtered.filter(u => u.university === selectedUniversity);
        }
        filtered.sort((a, b) =>
            sortOrder === "az"
                ? a.first_name.localeCompare(b.first_name)
                : b.first_name.localeCompare(a.first_name)
        );
        return filtered;
    }, [users, debouncedSearch, selectedUniversity, sortOrder]);

    const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
    const paginatedUsers = filteredUsers.slice((page - 1) * usersPerPage, page * usersPerPage);

    /* ── Couleurs du thème (bleu marine du site) ── */
    const navy   = "#1a3a5c";
    const navyHover = "#1e4976";
    const accent = "#2979b8";

    /* ── SVG topographic repeatable background (même style que header/fond du site) ── */
    const topoBg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='700'%3E%3Cstyle%3Epath%7Bfill:none;stroke:%23bfcfdf;stroke-width:0.9;opacity:0.6%7D%3C/style%3E%3Cpath d='M-50,350 Q80,260 180,350 T430,350 T680,350 T930,350'/%3E%3Cpath d='M-50,300 Q80,210 180,300 T430,300 T680,300 T930,300'/%3E%3Cpath d='M-50,400 Q80,310 180,400 T430,400 T680,400 T930,400'/%3E%3Cpath d='M-50,250 Q100,160 200,250 T460,250 T720,250 T980,250'/%3E%3Cpath d='M-50,450 Q100,360 200,450 T460,450 T720,450 T980,450'/%3E%3Cpath d='M-50,200 Q120,110 230,200 T490,200 T750,200'/%3E%3Cpath d='M-50,500 Q120,410 230,500 T490,500 T750,500'/%3E%3Cpath d='M-50,150 Q140,60 260,150 T520,150 T780,150'/%3E%3Cpath d='M-50,550 Q140,460 260,550 T520,550 T780,550'/%3E%3Cpath d='M-50,100 Q160,10 290,100 T560,100 T830,100'/%3E%3Cpath d='M-50,600 Q160,510 290,600 T560,600 T830,600'/%3E%3Cpath d='M-50,50 Q180,-40 310,50 T590,50'/%3E%3Cpath d='M-50,650 Q180,560 310,650 T590,650'/%3E%3C/svg%3E")`;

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
                            Les chercheurs permanents
                        </Typography>
                    </Box>
                    {!loading && (
                        <Typography variant="body2" sx={{ color: "#607d9a", pl: "20px" }}>
                            {filteredUsers.length} chercheur{filteredUsers.length !== 1 ? "s" : ""} enregistré{filteredUsers.length !== 1 ? "s" : ""}
                        </Typography>
                    )}
                </Box>

                {/* ── Barre outils ── */}
                <Paper
                    elevation={0}
                    sx={{
                        p: 2.5,
                        mb: 4,
                        borderRadius: 3,
                        backgroundColor: "rgba(255,255,255,0.88)",
                        backdropFilter: "blur(6px)",
                        border: "1px solid rgba(41,121,184,0.15)",
                        boxShadow: "0 2px 16px rgba(26,58,92,0.07)",
                    }}
                >
                    <Grid container spacing={2} alignItems="center">
                        {/* Recherche */}
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Rechercher par nom, email…"
                                value={searchTerm}
                                onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }}
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: 2,
                                        backgroundColor: "#fff",
                                        "&:hover fieldset": { borderColor: accent },
                                        "&.Mui-focused fieldset": { borderColor: accent },
                                    },
                                }}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon sx={{ color: accent, fontSize: 20 }} />
                                        </InputAdornment>
                                    ),
                                    endAdornment: searchTerm && (
                                        <InputAdornment position="end">
                                            <IconButton size="small" onClick={() => setSearchTerm("")}>
                                                <ClearIcon sx={{ fontSize: 18 }} />
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Grid>

                        {/* Filtre université */}
                        <Grid item xs={12} md={3}>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={selectedUniversity}
                                    onChange={(e) => { setSelectedUniversity(e.target.value); setPage(1); }}
                                    sx={{
                                        borderRadius: 2,
                                        backgroundColor: "#fff",
                                        "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: accent },
                                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: accent },
                                    }}
                                >
                                    {universities.map((uni, i) => (
                                        <MenuItem key={i} value={uni}>
                                            {uni === "all" ? "Toutes les universités" : uni}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Tri */}
                        <Grid item xs={12} md={3}>
                            <FormControl fullWidth size="small">
                                <Select
                                    value={sortOrder}
                                    onChange={(e) => setSortOrder(e.target.value)}
                                    sx={{
                                        borderRadius: 2,
                                        backgroundColor: "#fff",
                                        "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: accent },
                                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: accent },
                                    }}
                                >
                                    <MenuItem value="az">Nom A → Z</MenuItem>
                                    <MenuItem value="za">Nom Z → A</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </Paper>

                {/* ── États loading / error / vide ── */}
                {loading && (
                    <Box sx={{ textAlign: "center", py: 10 }}>
                        <CircularProgress sx={{ color: accent }} />
                        <Typography sx={{ mt: 2, color: "#607d9a" }}>
                            Chargement des chercheurs…
                        </Typography>
                    </Box>
                )}

                {error && !loading && (
                    <Alert severity="error" sx={{ borderRadius: 2 }}>{error}</Alert>
                )}

                {!loading && !error && paginatedUsers.length === 0 && (
                    <Alert severity="info" sx={{ borderRadius: 2 }}>
                        Aucun chercheur trouvé pour ces critères.
                    </Alert>
                )}

                {/* ── Grille de cartes ── */}
                {!loading && !error && paginatedUsers.length > 0 && (
                    <>
                        <Grid container spacing={3}>
                            {paginatedUsers.map((user) => (
                                <Grid item xs={12} md={6} key={user.id}>
                                    <Card
                                        elevation={0}
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 2,
                                            p: 2.5,
                                            borderRadius: 3,
                                            backgroundColor: "rgba(255,255,255,0.92)",
                                            border: "1px solid rgba(41,121,184,0.13)",
                                            boxShadow: "0 2px 12px rgba(26,58,92,0.07)",
                                            transition: "all 0.25s ease",
                                            "&:hover": {
                                                boxShadow: "0 6px 24px rgba(26,58,92,0.14)",
                                                borderColor: `rgba(41,121,184,0.35)`,
                                                transform: "translateY(-2px)",
                                            },
                                        }}
                                    >
                                        {/* Avatar avec bordure accent */}
                                        <Box sx={{ position: "relative", flexShrink: 0 }}>
                                            <Box
                                                component="img"
                                                src={
                                                    user.image
                                                        ? `http://backend_labo.test/storage/${user.image}`
                                                        : "/avatar.jpeg"
                                                }
                                                alt={`${user.first_name} ${user.last_name}`}
                                                sx={{
                                                    width: 72,
                                                    height: 72,
                                                    borderRadius: "50%",
                                                    objectFit: "cover",
                                                    display: "block",
                                                    border: `2.5px solid ${accent}`,
                                                    opacity: 0.95,
                                                }}
                                            />
                                        </Box>

                                        {/* Infos */}
                                        <Box flexGrow={1} minWidth={0}>
                                            <Typography
                                                fontWeight={700}
                                                sx={{
                                                    color: navy,
                                                    fontSize: "0.97rem",
                                                    whiteSpace: "nowrap",
                                                    overflow: "hidden",
                                                    textOverflow: "ellipsis",
                                                }}
                                            >
                                                {user.first_name} {user.last_name}
                                            </Typography>

                                            {user.university && (
                                                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.4 }}>
                                                    <SchoolIcon sx={{ fontSize: 13, color: accent, opacity: 0.8 }} />
                                                    <Typography
                                                        variant="body2"
                                                        sx={{
                                                            color: "#607d9a",
                                                            fontSize: "0.78rem",
                                                            whiteSpace: "nowrap",
                                                            overflow: "hidden",
                                                            textOverflow: "ellipsis",
                                                        }}
                                                    >
                                                        {user.university}
                                                    </Typography>
                                                </Box>
                                            )}

                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    color: accent,
                                                    fontSize: "0.78rem",
                                                    mt: 0.3,
                                                    whiteSpace: "nowrap",
                                                    overflow: "hidden",
                                                    textOverflow: "ellipsis",
                                                }}
                                            >
                                                {user.email}
                                            </Typography>
                                        </Box>

                                        {/* Bouton bleu marine */}
                                        <Button
                                            variant="contained"
                                            component={Link}
                                            to={`/researchers/${user.id}`}
                                            size="small"
                                            sx={{
                                                flexShrink: 0,
                                                borderRadius: 2,
                                                textTransform: "none",
                                                fontWeight: 600,
                                                fontSize: "0.82rem",
                                                px: 2,
                                                py: 0.8,
                                                backgroundColor: navy,
                                                "&:hover": { backgroundColor: navyHover },
                                                boxShadow: "none",
                                            }}
                                        >
                                            Détail
                                        </Button>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>

                        {/* ── Pagination ── */}
                        <Box display="flex" justifyContent="center" mt={5}>
                            <Pagination
                                count={totalPages}
                                page={page}
                                onChange={(_, value) => {
                                    setPage(value);
                                    window.scrollTo({ top: 0, behavior: "smooth" });
                                }}
                                color="primary"
                                shape="rounded"
                                sx={{
                                    "& .MuiPaginationItem-root": { color: navy },
                                    "& .Mui-selected": {
                                        backgroundColor: `${navy} !important`,
                                        color: "#fff",
                                    },
                                }}
                            />
                        </Box>
                    </>
                )}

            </Container>
        </Box>
    );
}