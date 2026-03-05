import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Box, Container, Typography, Grid, Card, CardContent,
    Chip, CircularProgress, TextField, InputAdornment,
    IconButton, FormControl, Select, MenuItem,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ScheduleIcon from '@mui/icons-material/Schedule';
import BuildIcon from '@mui/icons-material/Build';

const navy = "#1a3a5c";
const accent = "#2979b8";

const topoBg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='700'%3E%3Cstyle%3Epath%7Bfill:none;stroke:%23bfcfdf;stroke-width:0.9;opacity:0.6%7D%3C/style%3E%3Cpath d='M-50,350 Q80,260 180,350 T430,350 T680,350 T930,350'/%3E%3Cpath d='M-50,300 Q80,210 180,300 T430,300 T680,300 T930,300'/%3E%3Cpath d='M-50,400 Q80,310 180,400 T430,400 T680,400 T930,400'/%3E%3Cpath d='M-50,250 Q100,160 200,250 T460,250 T720,250 T980,250'/%3E%3Cpath d='M-50,450 Q100,360 200,450 T460,450 T720,450 T980,450'/%3E%3Cpath d='M-50,200 Q120,110 230,200 T490,200 T750,200'/%3E%3Cpath d='M-50,500 Q120,410 230,500 T490,500 T750,500'/%3E%3C/svg%3E")`;

function StatusBadge({ status }) {
    const ok = status === 'disponible';
    return (
        <Chip
            icon={ok ? <CheckCircleIcon sx={{ fontSize: '13px !important' }} /> : <ScheduleIcon sx={{ fontSize: '13px !important' }} />}
            label={ok ? 'Disponible' : 'En attente de livraison'}
            size="small"
            sx={{
                backgroundColor: ok ? 'rgba(46,125,50,0.1)' : 'rgba(237,108,2,0.1)',
                color: ok ? '#2e7d32' : '#e65100',
                fontWeight: 600, fontSize: '0.72rem',
                border: `1px solid ${ok ? 'rgba(46,125,50,0.25)' : 'rgba(237,108,2,0.25)'}`,
                '& .MuiChip-icon': { color: ok ? '#2e7d32' : '#e65100' },
            }}
        />
    );
}

export default function EquipementsPage() {
    const [equipements, setEquipements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    useEffect(() => {
        axios.get('http://backend_labo.test/api/equipements')
            .then(res => setEquipements(res.data.data || res.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const filtered = equipements.filter(eq => {
        const matchSearch = `${eq.nature} ${eq.lieu} ${eq.description || ''}`
            .toLowerCase().includes(search.toLowerCase());
        const matchStatus = filterStatus === 'all' || eq.statut === filterStatus;
        return matchSearch && matchStatus;
    });

    return (
        <Box sx={{
            minHeight: '100vh', backgroundColor: '#eef2f7',
            backgroundImage: topoBg, backgroundSize: '700px 700px',
            backgroundRepeat: 'repeat', py: 5,
        }}>
            <Container maxWidth="lg">

                {/* ── Bandeau hero ── */}
                <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', mb: 4, height: 160 }}>
                    <Box sx={{ position: 'absolute', inset: 0, backgroundImage: "url('/tools.jpeg')", backgroundSize: 'cover', backgroundPosition: 'center' }} />
                    <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(13,45,74,0.88) 0%, rgba(41,121,184,0.6) 100%)' }} />
                    <Box sx={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', alignItems: 'center', px: 4, gap: 2 }}>
                        <Box sx={{ width: 52, height: 52, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.15)', border: '1.5px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <BuildIcon sx={{ color: 'white', fontSize: 28 }} />
                        </Box>
                        <Box>
                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', letterSpacing: '0.18em', textTransform: 'uppercase', fontSize: '0.7rem', display: 'block' }}>
                                Laboratoire MSGH
                            </Typography>
                            <Typography variant="h4" fontWeight={700} sx={{ color: 'white', lineHeight: 1.2 }}>
                                Équipements Scientifiques
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>
                                Équipements opérationnels et disponibles (valeur &gt; 50 000 DT)
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                {/* ── Filtres ── */}
                <Box sx={{ p: 2.5, mb: 4, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.88)', border: '1px solid rgba(41,121,184,0.15)', boxShadow: '0 2px 16px rgba(26,58,92,0.07)', display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                    <TextField size="small" placeholder="Rechercher un équipement…" value={search}
                        onChange={e => setSearch(e.target.value)}
                        sx={{ flex: 1, minWidth: 220, '& .MuiOutlinedInput-root': { borderRadius: 2, backgroundColor: '#fff', '&:hover fieldset': { borderColor: accent }, '&.Mui-focused fieldset': { borderColor: accent } } }}
                        InputProps={{
                            startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: accent, fontSize: 18 }} /></InputAdornment>,
                            endAdornment: search && <InputAdornment position="end"><IconButton size="small" onClick={() => setSearch('')}><ClearIcon sx={{ fontSize: 16 }} /></IconButton></InputAdornment>,
                        }}
                    />
                    <FormControl size="small" sx={{ minWidth: 200 }}>
                        <Select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
                            sx={{ borderRadius: 2, backgroundColor: '#fff' }}>
                            <MenuItem value="all">Tous les statuts</MenuItem>
                            <MenuItem value="disponible">Disponible</MenuItem>
                            <MenuItem value="en_attente">En attente de livraison</MenuItem>
                        </Select>
                    </FormControl>
                    {!loading && (
                        <Typography variant="body2" sx={{ color: '#607d9a', ml: 'auto', fontSize: '0.8rem' }}>
                            {filtered.length} équipement{filtered.length !== 1 ? 's' : ''}
                        </Typography>
                    )}
                </Box>

                {/* ── Loading ── */}
                {loading && (
                    <Box sx={{ textAlign: 'center', py: 10 }}>
                        <CircularProgress sx={{ color: accent }} />
                        <Typography sx={{ mt: 2, color: '#607d9a' }}>Chargement des équipements…</Typography>
                    </Box>
                )}

                {/* ── Grille ── */}
                {!loading && (
                    <Grid container spacing={3}>
                        {filtered.map(eq => (
                            <Grid item xs={12} md={6} key={eq.id}>
                                <Card elevation={0} sx={{
                                    height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3,
                                    backgroundColor: 'rgba(255,255,255,0.93)',
                                    border: '1px solid rgba(41,121,184,0.13)',
                                    boxShadow: '0 2px 12px rgba(26,58,92,0.07)',
                                    transition: 'all 0.25s ease',
                                    '&:hover': { boxShadow: '0 6px 24px rgba(26,58,92,0.14)', borderColor: 'rgba(41,121,184,0.35)', transform: 'translateY(-2px)' },
                                }}>
                                    <Box sx={{ height: 4, borderRadius: '12px 12px 0 0', background: `linear-gradient(90deg, ${accent}, ${navy})` }} />
                                    <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                            {eq.numero && (
                                                <Box sx={{ minWidth: 36, height: 36, borderRadius: 1.5, flexShrink: 0, backgroundColor: 'rgba(41,121,184,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <Typography fontWeight={800} sx={{ color: accent, fontSize: '0.85rem' }}>{eq.numero}</Typography>
                                                </Box>
                                            )}
                                            <Typography fontWeight={700} sx={{ color: navy, fontSize: '0.95rem', lineHeight: 1.4 }}>{eq.nature}</Typography>
                                        </Box>
                                        {eq.description && (
                                            <Typography variant="body2" sx={{ color: '#607d9a', fontSize: '0.82rem', lineHeight: 1.7, whiteSpace: 'pre-line', display: '-webkit-box', WebkitLineClamp: 5, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                                {eq.description}
                                            </Typography>
                                        )}
                                        <Box sx={{ mt: 'auto', pt: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, borderTop: '1px solid rgba(41,121,184,0.1)' }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                <LocationOnIcon sx={{ fontSize: 14, color: accent, opacity: 0.7 }} />
                                                <Typography variant="caption" sx={{ color: '#607d9a', fontSize: '0.75rem' }}>{eq.lieu}</Typography>
                                            </Box>
                                            <StatusBadge status={eq.statut} />
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                        {filtered.length === 0 && (
                            <Grid item xs={12}>
                                <Box sx={{ textAlign: 'center', py: 8, color: '#607d9a' }}>
                                    <BuildIcon sx={{ fontSize: 48, opacity: 0.25, mb: 1 }} />
                                    <Typography>Aucun équipement trouvé.</Typography>
                                </Box>
                            </Grid>
                        )}
                    </Grid>
                )}
            </Container>
        </Box>
    );
}