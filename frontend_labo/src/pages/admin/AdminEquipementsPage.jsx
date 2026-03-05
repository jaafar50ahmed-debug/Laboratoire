import React, { useState, useEffect, useRef } from 'react';
import api from '../../services/api';   // ✅ instance avec token automatique
import {
    Box, Container, Typography, Grid, Card, CardContent, CardActions,
    Button, TextField, MenuItem, FormControl, Select, InputLabel,
    Dialog, DialogTitle, DialogContent, DialogActions,
    IconButton, Alert, CircularProgress, Chip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import BuildIcon from '@mui/icons-material/Build';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ScheduleIcon from '@mui/icons-material/Schedule';
import CloseIcon from '@mui/icons-material/Close';
import SaveIcon from '@mui/icons-material/Save';
import ImageIcon from '@mui/icons-material/Image';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

/* ── constantes ── */
const API = '/admin/equipements';   // ✅ chemin relatif — baseURL déjà dans api.js
const navy = '#1a3a5c';
const accent = '#2979b8';
const topoBg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='700'%3E%3Cstyle%3Epath%7Bfill:none;stroke:%23bfcfdf;stroke-width:0.9;opacity:0.6%7D%3C/style%3E%3Cpath d='M-50,350 Q80,260 180,350 T430,350 T680,350 T930,350'/%3E%3Cpath d='M-50,300 Q80,210 180,300 T430,300 T680,300 T930,300'/%3E%3Cpath d='M-50,400 Q80,310 180,400 T430,400 T680,400 T930,400'/%3E%3Cpath d='M-50,250 Q100,160 200,250 T460,250 T720,250 T980,250'/%3E%3Cpath d='M-50,450 Q100,360 200,450 T460,450 T720,450 T980,450'/%3E%3C/svg%3E")`;
const EMPTY = { numero: '', nature: '', description: '', lieu: 'Faculté des Sciences de Sfax', statut: 'disponible' };

export default function AdminEquipementsPage() {
    const [equipements, setEquipements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openDialog, setOpenDialog] = useState(false);
    const [editItem, setEditItem] = useState(null);
    const [form, setForm] = useState(EMPTY);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [saving, setSaving] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [alertMsg, setAlertMsg] = useState(null);
    const fileInputRef = useRef();

    useEffect(() => { load(); }, []);

    /* ── Charger la liste ── */
    const load = () => {
        setLoading(true);
        api.get(API)
            .then(res => setEquipements(res.data.data || res.data))
            .catch(err => {
                console.error(err);
                flash('error', 'Erreur de chargement.');
            })
            .finally(() => setLoading(false));
    };

    const flash = (type, msg) => {
        setAlertMsg({ type, msg });
        setTimeout(() => setAlertMsg(null), 3000);
    };

    /* ── Ouvrir dialogs ── */
    const openCreate = () => {
        setEditItem(null);
        setForm(EMPTY);
        setImageFile(null);
        setImagePreview(null);
        setOpenDialog(true);
    };

    const openEdit = (eq) => {
        setEditItem(eq);
        setForm({
            numero: eq.numero || '',
            nature: eq.nature || '',
            description: eq.description || '',
            lieu: eq.lieu || 'Faculté des Sciences de Sfax',
            statut: eq.statut || 'disponible',
        });
        setImageFile(null);
        setImagePreview(eq.image_url || null);
        setOpenDialog(true);
    };

    /* ── Gestion image ── */
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
    };

    const clearImage = () => {
        setImageFile(null);
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleDeleteImage = async (eq) => {
        try {
            await api.delete(`${API}/${eq.id}/image`);
            flash('success', 'Image supprimée.');
            load();
        } catch { flash('error', "Erreur suppression image."); }
    };

    /* ── Sauvegarder ── */
    const handleSave = async () => {
        if (!form.nature.trim()) return;
        setSaving(true);
        try {
            const fd = new FormData();
            Object.entries(form).forEach(([k, v]) => fd.append(k, v));
            if (imageFile) fd.append('image', imageFile);

            if (editItem) {
                fd.append('_method', 'PUT');
                await api.post(`${API}/${editItem.id}`, fd);
            } else {
                await api.post(API, fd);
            }
            flash('success', editItem ? 'Équipement mis à jour.' : 'Équipement ajouté.');
            setOpenDialog(false);
            load();
        } catch (e) {
            console.error(e);
            const msg = e.response?.data?.message || e.response?.data?.error || e.message || 'Erreur inconnue';
            flash('error', `Erreur ${e.response?.status || ''} : ${msg}`);
        } finally {
            setSaving(false);
        }
    };

    /* ── Supprimer ── */
    const handleDelete = async () => {
        try {
            await api.delete(`${API}/${deleteId}`);
            flash('success', 'Équipement supprimé.');
            setDeleteId(null);
            load();
        } catch {
            flash('error', 'Erreur suppression.');
            setDeleteId(null);
        }
    };

    /* ── Zone upload drag & drop ── */
    const UploadZone = () => (
        <Box
            onClick={() => fileInputRef.current?.click()}
            onDragOver={e => e.preventDefault()}
            onDrop={e => {
                e.preventDefault();
                const file = e.dataTransfer.files[0];
                if (file?.type.startsWith('image/')) {
                    setImageFile(file);
                    setImagePreview(URL.createObjectURL(file));
                }
            }}
            sx={{
                border: `2px dashed rgba(41,121,184,0.4)`, borderRadius: 2,
                p: 2, textAlign: 'center', cursor: 'pointer',
                backgroundColor: 'rgba(41,121,184,0.03)',
                transition: 'all 0.2s',
                '&:hover': { borderColor: accent, backgroundColor: 'rgba(41,121,184,0.07)' },
            }}
        >
            {imagePreview ? (
                <Box sx={{ position: 'relative' }}>
                    <Box component="img" src={imagePreview} alt="preview"
                        sx={{ width: '100%', maxHeight: 180, objectFit: 'cover', borderRadius: 1.5 }} />
                    <IconButton size="small"
                        onClick={e => { e.stopPropagation(); clearImage(); }}
                        sx={{ position: 'absolute', top: 6, right: 6, backgroundColor: 'rgba(0,0,0,0.55)', color: 'white', '&:hover': { backgroundColor: 'rgba(198,40,40,0.85)' } }}>
                        <CloseIcon sx={{ fontSize: 14 }} />
                    </IconButton>
                    <Typography variant="caption" sx={{ display: 'block', mt: 1, color: '#607d9a' }}>
                        Cliquer pour changer
                    </Typography>
                </Box>
            ) : (
                <Box sx={{ py: 1.5 }}>
                    <UploadFileIcon sx={{ fontSize: 36, color: accent, opacity: 0.6, mb: 1 }} />
                    <Typography variant="body2" fontWeight={600} sx={{ color: navy }}>Glisser une image ici</Typography>
                    <Typography variant="caption" sx={{ color: '#607d9a' }}>ou cliquer — JPG, PNG, WEBP (max 2 Mo)</Typography>
                </Box>
            )}
        </Box>
    );

    /* ════════════════════ RENDU ════════════════════ */
    return (
        <Box sx={{ minHeight: '100vh', backgroundColor: '#eef2f7', backgroundImage: topoBg, backgroundSize: '700px 700px', backgroundRepeat: 'repeat', py: 5 }}>
            <Container maxWidth="lg">

                {/* ── En-tête ── */}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{ width: 4, height: 34, borderRadius: 2, background: `linear-gradient(180deg, ${accent}, ${navy})` }} />
                        <Box>
                            <Typography variant="h4" fontWeight={700} sx={{ color: navy }}>Gestion des Équipements</Typography>
                            {!loading && (
                                <Typography variant="body2" sx={{ color: '#607d9a' }}>
                                    {equipements.length} équipement{equipements.length !== 1 ? 's' : ''}
                                </Typography>
                            )}
                        </Box>
                    </Box>
                    <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate}
                        sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 2, backgroundColor: navy, px: 2.5, py: 1, '&:hover': { backgroundColor: '#1e4976' }, boxShadow: 'none' }}>
                        Ajouter un équipement
                    </Button>
                </Box>

                {alertMsg && (
                    <Alert severity={alertMsg.type} sx={{ mb: 3, borderRadius: 2 }} onClose={() => setAlertMsg(null)}>
                        {alertMsg.msg}
                    </Alert>
                )}

                {loading && <Box sx={{ textAlign: 'center', py: 10 }}><CircularProgress sx={{ color: accent }} /></Box>}

                {/* ── Grille ── */}
                {!loading && (
                    <Grid container spacing={3}>
                        {equipements.map(eq => (
                            <Grid item xs={12} md={6} key={eq.id}>
                                <Card elevation={0} sx={{
                                    height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3,
                                    backgroundColor: 'rgba(255,255,255,0.93)', border: '1px solid rgba(41,121,184,0.13)',
                                    boxShadow: '0 2px 12px rgba(26,58,92,0.07)', overflow: 'hidden',
                                    transition: 'all 0.25s ease', '&:hover': { boxShadow: '0 6px 24px rgba(26,58,92,0.12)' },
                                }}>
                                    <Box sx={{ height: 4, background: `linear-gradient(90deg, ${accent}, ${navy})` }} />

                                    {/* Image */}
                                    {eq.image_url ? (
                                        <Box sx={{ position: 'relative', height: 160, overflow: 'hidden' }}>
                                            <Box component="img" src={eq.image_url} alt={eq.nature}
                                                sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease', '&:hover': { transform: 'scale(1.04)' } }} />
                                            <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.92))' }} />
                                            <IconButton size="small" onClick={() => handleDeleteImage(eq)}
                                                sx={{ position: 'absolute', top: 8, right: 8, backgroundColor: 'rgba(0,0,0,0.5)', color: 'white', '&:hover': { backgroundColor: 'rgba(198,40,40,0.85)' } }}>
                                                <DeleteOutlineIcon sx={{ fontSize: 16 }} />
                                            </IconButton>
                                        </Box>
                                    ) : (
                                        <Box sx={{ height: 72, backgroundColor: 'rgba(41,121,184,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px dashed rgba(41,121,184,0.12)' }}>
                                            <ImageIcon sx={{ fontSize: 22, color: accent, opacity: 0.25 }} />
                                            <Typography variant="caption" sx={{ ml: 1, color: '#607d9a', opacity: 0.5 }}>Aucune image</Typography>
                                        </Box>
                                    )}

                                    <CardContent sx={{ p: 3, flexGrow: 1 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 1.5 }}>
                                            {eq.numero && (
                                                <Box sx={{ minWidth: 36, height: 36, borderRadius: 1.5, flexShrink: 0, backgroundColor: 'rgba(41,121,184,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <Typography fontWeight={800} sx={{ color: accent, fontSize: '0.85rem' }}>{eq.numero}</Typography>
                                                </Box>
                                            )}
                                            <Typography fontWeight={700} sx={{ color: navy, fontSize: '0.95rem', lineHeight: 1.4 }}>{eq.nature}</Typography>
                                        </Box>
                                        {eq.description && (
                                            <Typography variant="body2" sx={{ color: '#607d9a', fontSize: '0.82rem', lineHeight: 1.7, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', mb: 1.5 }}>
                                                {eq.description}
                                            </Typography>
                                        )}
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', pt: 1.5, borderTop: '1px solid rgba(41,121,184,0.1)' }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flex: 1 }}>
                                                <LocationOnIcon sx={{ fontSize: 14, color: accent, opacity: 0.7 }} />
                                                <Typography variant="caption" sx={{ color: '#607d9a', fontSize: '0.75rem' }}>{eq.lieu}</Typography>
                                            </Box>
                                            <Chip
                                                icon={eq.statut === 'disponible' ? <CheckCircleIcon sx={{ fontSize: '13px !important' }} /> : <ScheduleIcon sx={{ fontSize: '13px !important' }} />}
                                                label={eq.statut === 'disponible' ? 'Disponible' : 'En attente'}
                                                size="small"
                                                sx={{
                                                    backgroundColor: eq.statut === 'disponible' ? 'rgba(46,125,50,0.1)' : 'rgba(237,108,2,0.1)',
                                                    color: eq.statut === 'disponible' ? '#2e7d32' : '#e65100',
                                                    fontWeight: 600, fontSize: '0.7rem',
                                                    border: `1px solid ${eq.statut === 'disponible' ? 'rgba(46,125,50,0.25)' : 'rgba(237,108,2,0.25)'}`,
                                                    '& .MuiChip-icon': { color: eq.statut === 'disponible' ? '#2e7d32' : '#e65100' },
                                                }}
                                            />
                                        </Box>
                                    </CardContent>

                                    <CardActions sx={{ px: 2.5, pb: 2.5, pt: 0, gap: 1 }}>
                                        <Button size="small" startIcon={<EditIcon sx={{ fontSize: '15px !important' }} />} onClick={() => openEdit(eq)}
                                            sx={{ textTransform: 'none', fontWeight: 600, fontSize: '0.8rem', color: accent, borderRadius: 2, backgroundColor: 'rgba(41,121,184,0.08)', '&:hover': { backgroundColor: accent, color: 'white' }, transition: 'all 0.2s ease' }}>
                                            Modifier
                                        </Button>
                                        <Button size="small" startIcon={<DeleteIcon sx={{ fontSize: '15px !important' }} />} onClick={() => setDeleteId(eq.id)}
                                            sx={{ textTransform: 'none', fontWeight: 600, fontSize: '0.8rem', color: '#c62828', borderRadius: 2, backgroundColor: 'rgba(198,40,40,0.07)', '&:hover': { backgroundColor: '#c62828', color: 'white' }, transition: 'all 0.2s ease' }}>
                                            Supprimer
                                        </Button>
                                    </CardActions>
                                </Card>
                            </Grid>
                        ))}

                        {equipements.length === 0 && (
                            <Grid item xs={12}>
                                <Box sx={{ textAlign: 'center', py: 10, color: '#607d9a' }}>
                                    <BuildIcon sx={{ fontSize: 48, opacity: 0.25, mb: 1 }} />
                                    <Typography>Aucun équipement. Cliquez sur "Ajouter" pour commencer.</Typography>
                                </Box>
                            </Grid>
                        )}
                    </Grid>
                )}
            </Container>

            {/* ══════════ Dialog Ajouter / Modifier ══════════ */}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth
                PaperProps={{ sx: { borderRadius: 3, overflow: 'hidden' } }}>
                <Box sx={{ background: `linear-gradient(120deg, ${navy}, ${accent})`, px: 3, py: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="h6" fontWeight={700} sx={{ color: 'white', fontSize: '1rem' }}>
                        {editItem ? "Modifier l'équipement" : "Ajouter un équipement"}
                    </Typography>
                    <IconButton size="small" onClick={() => setOpenDialog(false)} sx={{ color: 'white' }}>
                        <CloseIcon fontSize="small" />
                    </IconButton>
                </Box>

                <DialogContent sx={{ pt: 3, pb: 2, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                    <TextField label="Numéro (ex: I, II, III…)" size="small" fullWidth
                        value={form.numero} onChange={e => setForm(p => ({ ...p, numero: e.target.value }))}
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <TextField label="Nature de l'équipement *" size="small" fullWidth required
                        value={form.nature} onChange={e => setForm(p => ({ ...p, nature: e.target.value }))}
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <TextField label="Description détaillée" size="small" fullWidth multiline rows={4}
                        value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                        placeholder="Détails des composants, caractéristiques…"
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <TextField label="Lieu d'affectation" size="small" fullWidth
                        value={form.lieu} onChange={e => setForm(p => ({ ...p, lieu: e.target.value }))}
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                    <FormControl size="small" fullWidth>
                        <InputLabel>Statut</InputLabel>
                        <Select value={form.statut} label="Statut"
                            onChange={e => setForm(p => ({ ...p, statut: e.target.value }))} sx={{ borderRadius: 2 }}>
                            <MenuItem value="disponible">Disponible</MenuItem>
                            <MenuItem value="en_attente">Commandé mais pas encore délivré</MenuItem>
                        </Select>
                    </FormControl>

                    {/* Zone image */}
                    <Box>
                        <Typography variant="body2" fontWeight={600} sx={{ color: navy, mb: 1 }}>
                            Image de l'équipement
                        </Typography>
                        <input type="file" accept="image/*" ref={fileInputRef}
                            style={{ display: 'none' }} onChange={handleFileChange} />
                        <UploadZone />
                    </Box>
                </DialogContent>

                <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
                    <Button onClick={() => setOpenDialog(false)}
                        sx={{ textTransform: 'none', borderRadius: 2, color: '#607d9a' }}>Annuler</Button>
                    <Button variant="contained"
                        startIcon={saving ? <CircularProgress size={14} sx={{ color: 'white' }} /> : <SaveIcon />}
                        onClick={handleSave} disabled={saving || !form.nature.trim()}
                        sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 2, backgroundColor: navy, '&:hover': { backgroundColor: '#1e4976' }, boxShadow: 'none' }}>
                        {saving ? 'Enregistrement…' : (editItem ? 'Mettre à jour' : 'Ajouter')}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* ══════════ Dialog Suppression ══════════ */}
            <Dialog open={Boolean(deleteId)} onClose={() => setDeleteId(null)} maxWidth="xs" fullWidth
                PaperProps={{ sx: { borderRadius: 3 } }}>
                <DialogTitle sx={{ fontWeight: 700, color: navy, pb: 1 }}>Confirmer la suppression</DialogTitle>
                <DialogContent>
                    <Typography variant="body2" sx={{ color: '#607d9a' }}>
                        Cette action est irréversible. Voulez-vous vraiment supprimer cet équipement ?
                    </Typography>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                    <Button onClick={() => setDeleteId(null)}
                        sx={{ textTransform: 'none', borderRadius: 2, color: '#607d9a' }}>Annuler</Button>
                    <Button variant="contained" onClick={handleDelete}
                        sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 2, backgroundColor: '#c62828', '&:hover': { backgroundColor: '#b71c1c' }, boxShadow: 'none' }}>
                        Supprimer
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}