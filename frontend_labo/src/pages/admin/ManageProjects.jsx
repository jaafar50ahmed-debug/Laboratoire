import React, { useState, useEffect } from 'react';
import { projects, groups, users } from '../../services/api';
import {
    Container,
    Paper,
    Typography,
    Box,
    Button,
    TextField,
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Chip,
    IconButton,
    Grid,
    Avatar,
    Divider,
    Autocomplete,
    Tabs,
    Tab,
    Tooltip,
} from '@mui/material';
import RichTextContent from '../../components/RichTextContent';
import {
    Add as AddIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Group as GroupIcon,
    ExpandMore as ExpandMoreIcon,
    ExpandLess as ExpandLessIcon,
} from '@mui/icons-material';

export default function ManageProjects() {
    const [projectsList, setProjectsList] = useState([]);
    const [openDialog, setOpenDialog] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        status: 'draft',
        start_date: '',
        end_date: ''
    });
    const [editingId, setEditingId] = useState(null);

    // ── Group state ──────────────────────────────────────────
    const [groupDialog, setGroupDialog] = useState(false);
    const [groupProject, setGroupProject] = useState(null);
    const [groupTab, setGroupTab] = useState(0);
    const [groupForm, setGroupForm] = useState({ name: '', description: '' });
    const [allUsers, setAllUsers] = useState([]);
    const [selectedMembers, setSelectedMembers] = useState([]);
    const [expandedId, setExpandedId] = useState(null);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await projects.getAll();
            setProjectsList(response.data);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleSubmit = async () => {
        try {
            if (editingId) {
                await projects.update(editingId, formData);
            } else {
                await projects.create(formData);
            }
            fetchProjects();
            handleCloseDialog();
            alert('Projet enregistré avec succès');
        } catch (error) {
            alert('Erreur lors de l\'enregistrement');
        }
    };

    const handleEdit = (project) => {
        setFormData({
            name: project.name,
            description: project.description || '',
            status: project.status,
            start_date: project.start_date || '',
            end_date: project.end_date || ''
        });
        setEditingId(project.id);
        setOpenDialog(true);
    };

    const handleDelete = async (id) => {
        if (!confirm('Supprimer ce projet ?')) return;
        try {
            await projects.delete(id);
            fetchProjects();
            alert('Projet supprimé');
        } catch (error) {
            alert('Erreur lors de la suppression');
        }
    };

    const handleCloseDialog = () => {
        setFormData({ name: '', description: '', status: 'draft', start_date: '', end_date: '' });
        setEditingId(null);
        setOpenDialog(false);
    };

    // ── Group handlers ───────────────────────────────────────

    const handleOpenGroupDialog = async (project) => {
        setGroupProject(project);
        setGroupTab(0);
        setGroupForm({
            name: project.group?.name || '',
            description: project.group?.description || '',
        });
        setSelectedMembers(project.group?.users || []);
        try {
            const res = await users.getAll();
            setAllUsers(res.data);
        } catch {
            setAllUsers([]);
        }
        setGroupDialog(true);
    };

    const handleCloseGroupDialog = () => {
        setGroupDialog(false);
        setGroupProject(null);
        setGroupForm({ name: '', description: '' });
        setSelectedMembers([]);
        setAllUsers([]);
    };

    const handleSaveGroup = async () => {
        if (!groupForm.name.trim()) {
            alert('Le nom du groupe est requis');
            return;
        }
        try {
            const memberIds = selectedMembers.map(m => m.id);
            if (groupProject.group?.id) {
                await groups.update(groupProject.group.id, {
                    ...groupForm,
                    members: memberIds,
                });
            } else {
                await groups.create({
                    ...groupForm,
                    project_id: groupProject.id,
                    members: memberIds,
                });
            }
            fetchProjects();
            handleCloseGroupDialog();
            alert('Groupe enregistré avec succès');
        } catch (error) {
            alert('Erreur lors de l\'enregistrement du groupe');
        }
    };

    // ────────────────────────────────────────────────────────

    const statusColors = { draft: 'default', active: 'success', completed: 'primary' };
    const statusLabels = { draft: 'Brouillon', active: 'Actif', completed: 'Terminé' };

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" component="h1" fontWeight="bold">
                    Gestion des Projets
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenDialog(true)}>
                    Nouveau Projet
                </Button>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {projectsList.map(project => (
                    <Paper key={project.id} sx={{ p: 3 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <Box sx={{ flex: 1 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                                    <Typography variant="h6">{project.name}</Typography>
                                    <Chip label={statusLabels[project.status]} color={statusColors[project.status]} size="small" />
                                </Box>
                                {project.description && (
                                    <RichTextContent
                                        text={project.description}
                                        sx={{ fontSize: '0.875rem', color: 'text.secondary', mb: 2 }}
                                    />
                                )}
                                <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                                    {project.start_date && (
                                        <Typography variant="caption" color="text.secondary">
                                            📅 Début: {new Date(project.start_date).toLocaleDateString('fr-FR')}
                                        </Typography>
                                    )}
                                    {project.end_date && (
                                        <Typography variant="caption" color="text.secondary">
                                            📅 Fin: {new Date(project.end_date).toLocaleDateString('fr-FR')}
                                        </Typography>
                                    )}
                                </Box>
                            </Box>

                            <Box sx={{ display: 'flex', gap: 1 }}>
                                <Tooltip title={project.group ? 'Modifier le groupe' : 'Créer un groupe'}>
                                    <IconButton color="secondary" onClick={() => handleOpenGroupDialog(project)}>
                                        <GroupIcon />
                                    </IconButton>
                                </Tooltip>
                                <IconButton color="primary" onClick={() => handleEdit(project)}>
                                    <EditIcon />
                                </IconButton>
                                <IconButton color="error" onClick={() => handleDelete(project.id)}>
                                    <DeleteIcon />
                                </IconButton>
                            </Box>
                        </Box>

                        {/* Affichage groupe dépliable */}
                        {project.group && (
                            <>
                                <Divider sx={{ mt: 2 }} />
                                <Box
                                    sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1.5, cursor: 'pointer' }}
                                    onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
                                >
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <GroupIcon fontSize="small" color="primary" />
                                        <Typography variant="subtitle2" fontWeight={600}>
                                            {project.group.name}
                                        </Typography>
                                        <Chip
                                            label={`${project.group.users?.length ?? 0} membre(s)`}
                                            size="small"
                                            variant="outlined"
                                        />
                                    </Box>
                                    {expandedId === project.id ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
                                </Box>

                                {expandedId === project.id && (
                                    <Box sx={{ mt: 1.5, pl: 1 }}>
                                        {project.group.description && (
                                            <RichTextContent
                                                text={project.group.description}
                                                sx={{ fontSize: '0.875rem', color: 'text.secondary', mb: 1.5 }}
                                            />
                                        )}
                                        {(project.group.users ?? []).length > 0 ? (
                                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                                {project.group.users.map(member => (
                                                    <Box key={member.id} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                        <Avatar sx={{ width: 30, height: 30, fontSize: 13, bgcolor: 'primary.main' }}>
                                                            {member.first_name?.[0]}{member.last_name?.[0]}
                                                        </Avatar>
                                                        <Box>
                                                            <Typography variant="body2" fontWeight={500}>
                                                                {member.first_name} {member.last_name}
                                                            </Typography>
                                                            <Typography variant="caption" color="text.secondary">
                                                                {member.grade ?? member.email}
                                                            </Typography>
                                                        </Box>
                                                        {member.pivot?.role && (
                                                            <Chip label={member.pivot.role} size="small" variant="outlined" sx={{ ml: 'auto' }} />
                                                        )}
                                                    </Box>
                                                ))}
                                            </Box>
                                        ) : (
                                            <Typography variant="body2" color="text.secondary" fontStyle="italic">
                                                Aucun membre.
                                            </Typography>
                                        )}
                                    </Box>
                                )}
                            </>
                        )}
                    </Paper>
                ))}
            </Box>

            {/* Dialog projet (inchangé) */}
            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
                <DialogTitle>
                    {editingId ? 'Modifier le projet' : 'Nouveau projet'}
                </DialogTitle>
                <DialogContent>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
                        <TextField
                            fullWidth
                            label="Nom du projet"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                        <TextField
                            fullWidth
                            label="Description"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            multiline
                            minRows={6}
                            placeholder="Retours à la ligne et liens (https://…) conservés"
                        />
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={4}>
                                <TextField
                                    fullWidth
                                    select
                                    label="Statut"
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                >
                                    <MenuItem value="draft">Brouillon</MenuItem>
                                    <MenuItem value="active">Actif</MenuItem>
                                    <MenuItem value="completed">Terminé</MenuItem>
                                </TextField>
                            </Grid>
                            <Grid item xs={12} sm={4}>
                                <TextField
                                    fullWidth
                                    label="Date début"
                                    type="date"
                                    value={formData.start_date}
                                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                                    InputLabelProps={{ shrink: true }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={4}>
                                <TextField
                                    fullWidth
                                    label="Date fin"
                                    type="date"
                                    value={formData.end_date}
                                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                                    InputLabelProps={{ shrink: true }}
                                />
                            </Grid>
                        </Grid>
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>Annuler</Button>
                    <Button variant="contained" onClick={handleSubmit}>
                        {editingId ? 'Modifier' : 'Créer'}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Dialog groupe */}
            <Dialog open={groupDialog} onClose={handleCloseGroupDialog} maxWidth="sm" fullWidth>
                <DialogTitle>
                    {groupProject?.group ? 'Modifier le groupe' : 'Créer un groupe'} — {groupProject?.name}
                </DialogTitle>
                <DialogContent>
                    <Tabs value={groupTab} onChange={(_, v) => setGroupTab(v)} sx={{ mb: 2 }}>
                        <Tab label="Informations" />
                        <Tab label="Membres" />
                    </Tabs>

                    {groupTab === 0 && (
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <TextField
                                fullWidth
                                label="Nom du groupe"
                                value={groupForm.name}
                                onChange={(e) => setGroupForm({ ...groupForm, name: e.target.value })}
                                required
                            />
                            <TextField
                                fullWidth
                                label="Description"
                                value={groupForm.description}
                                onChange={(e) => setGroupForm({ ...groupForm, description: e.target.value })}
                                multiline
                                minRows={5}
                                placeholder="Retours à la ligne et liens conservés"
                            />
                        </Box>
                    )}

                    {groupTab === 1 && (
                        <Box>
                            <Autocomplete
                                multiple
                                options={allUsers}
                                value={selectedMembers}
                                onChange={(_, value) => setSelectedMembers(value)}
                                getOptionLabel={(u) => `${u.first_name} ${u.last_name} (${u.email})`}
                                isOptionEqualToValue={(opt, val) => opt.id === val.id}
                                renderInput={(params) => (
                                    <TextField {...params} label="Ajouter des membres" placeholder="Rechercher..." />
                                )}
                                renderTags={(value, getTagProps) =>
                                    value.map((member, index) => (
                                        <Chip
                                            key={member.id}
                                            label={`${member.first_name} ${member.last_name}`}
                                            avatar={<Avatar>{member.first_name?.[0]}</Avatar>}
                                            {...getTagProps({ index })}
                                        />
                                    ))
                                }
                            />
                            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                                {selectedMembers.length} membre(s) sélectionné(s)
                            </Typography>
                        </Box>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseGroupDialog}>Annuler</Button>
                    <Button variant="contained" onClick={handleSaveGroup}>
                        {groupProject?.group ? 'Mettre à jour' : 'Créer'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
}