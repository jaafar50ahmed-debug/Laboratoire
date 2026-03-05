import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import {
    Container,
    Box,
    Paper,
    TextField,
    Button,
    Typography,
    Alert,
    CircularProgress,
    MenuItem,
    InputAdornment,
    Avatar,
} from '@mui/material';

import {
    PersonAdd as PersonAddIcon,
    Email as EmailIcon,
    Phone as PhoneIcon,
    School as SchoolIcon,
    Lock as LockIcon,
    CameraAlt as CameraAltIcon,
} from '@mui/icons-material';


/* 🔥 IMPORTANT : COMPOSANT EN DEHORS */
const FieldRow = ({ left, right }) => (
    <Box sx={{ display: 'flex', gap: 3, mb: 3 }}>
        <Box sx={{ flex: 1 }}>{left}</Box>
        <Box sx={{ flex: 1 }}>{right}</Box>
    </Box>
);


export default function Register() {

    const navigate = useNavigate();
    const { register } = useAuth();

    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        email_secondary: '',
        password: '',
        password_confirmation: '',
        phone: '',
        grade: '',
        image: null,
    });

    const [imagePreview, setImagePreview] = useState(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const grades = [
        'Doctorant',
        'Maître Assistant',
        'Maître de Conférences',
        'Professeur',
    ];

    /* ================= CHANGE ================= */
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError('');
    };

    /* ================= IMAGE ================= */
    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!file.type.startsWith('image/')) {
            setError('Veuillez sélectionner une image valide');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("L'image ne doit pas dépasser 5MB");
            return;
        }

        setFormData(prev => ({ ...prev, image: file }));

        const reader = new FileReader();
        reader.onloadend = () => setImagePreview(reader.result);
        reader.readAsDataURL(file);
    };

    /* ================= SUBMIT ================= */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.password !== formData.password_confirmation) {
            setError('Les mots de passe ne correspondent pas');
            setLoading(false);
            return;
        }

        const submitData = new FormData();
        Object.keys(formData).forEach(key => {
            if (formData[key]) submitData.append(key, formData[key]);
        });

        const result = await register(submitData);

        if (result.success) {
            setSuccess(result.message);
            setTimeout(() => navigate('/login'), 3000);
        } else {
            setError(result.message);
        }

        setLoading(false);
    };
    

    /* ================= UI ================= */
    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'grey.100', py: 6 }}>
            <Container maxWidth="md">
                <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>

                    {/* Title */}
                    <Box sx={{ textAlign: 'center', mb: 4 }}>
                        <PersonAddIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                        <Typography variant="h4" fontWeight="bold">
                            Inscription
                        </Typography>
                        <Typography color="text.secondary">
                            Créez votre compte chercheur
                        </Typography>
                    </Box>

                    {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
                    {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}

                    <Box component="form" onSubmit={handleSubmit}>

                        {/* PHOTO */}
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
                            <Avatar
                                src={imagePreview}
                                sx={{
                                    width: 120,
                                    height: 120,
                                    mb: 2,
                                    border: '3px solid',
                                    borderColor: 'primary.main',
                                }}
                            >
                                <CameraAltIcon sx={{ fontSize: 40 }} />
                            </Avatar>

                            <Button variant="outlined" component="label" startIcon={<CameraAltIcon />}>
                                Choisir une photo
                                <input hidden type="file" accept="image/*" onChange={handleImageChange} />
                            </Button>

                            <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                                JPG, PNG ou GIF (max. 5MB)
                            </Typography>
                        </Box>

                        {/* NAME */}
                        <FieldRow
                            left={<TextField fullWidth label="Prénom" name="first_name" value={formData.first_name} onChange={handleChange} required />}
                            right={<TextField fullWidth label="Nom" name="last_name" value={formData.last_name} onChange={handleChange} required />}
                        />

                        {/* EMAIL */}
                        <FieldRow
                            left={
                                <TextField
                                    fullWidth label="Email principal" name="email" type="email"
                                    value={formData.email} onChange={handleChange} required
                                    InputProps={{ startAdornment: <InputAdornment position="start"><EmailIcon /></InputAdornment> }}
                                />
                            }
                            right={
                                <TextField
                                    fullWidth label="Email secondaire" name="email_secondary" type="email"
                                    value={formData.email_secondary} onChange={handleChange}
                                    InputProps={{ startAdornment: <InputAdornment position="start"><EmailIcon /></InputAdornment> }}
                                />
                            }
                        />

                        {/* PHONE + GRADE */}
                        <FieldRow
                            left={
                                <TextField
                                    fullWidth label="Téléphone" name="phone"
                                    value={formData.phone} onChange={handleChange}
                                    InputProps={{ startAdornment: <InputAdornment position="start"><PhoneIcon /></InputAdornment> }}
                                />
                            }
                            right={
                                <TextField
                                    fullWidth select label="Grade" name="grade"
                                    value={formData.grade} onChange={handleChange}
                                    InputProps={{ startAdornment: <InputAdornment position="start"><SchoolIcon /></InputAdornment> }}
                                >
                                    <MenuItem value="">Sélectionner un grade</MenuItem>
                                    {grades.map(g => <MenuItem key={g} value={g}>{g}</MenuItem>)}
                                </TextField>
                            }
                        />

                        {/* PASSWORD */}
                        <FieldRow
                            left={
                                <TextField
                                    fullWidth label="Mot de passe" name="password" type="password"
                                    value={formData.password} onChange={handleChange} required
                                    InputProps={{ startAdornment: <InputAdornment position="start"><LockIcon /></InputAdornment> }}
                                />
                            }
                            right={
                                <TextField
                                    fullWidth label="Confirmer mot de passe" name="password_confirmation" type="password"
                                    value={formData.password_confirmation} onChange={handleChange} required
                                    InputProps={{ startAdornment: <InputAdornment position="start"><LockIcon /></InputAdornment> }}
                                />
                            }
                        />

                        {/* SUBMIT */}
                        <Button fullWidth type="submit" variant="contained" size="large" disabled={loading} sx={{ py: 1.5, mb: 2 }}>
                            {loading ? <CircularProgress size={24} color="inherit" /> : "S'inscrire"}
                        </Button>

                        <Box sx={{ textAlign: 'center' }}>
                            <Typography variant="body2">
                                Déjà un compte ? <Link to="/login">Se connecter</Link>
                            </Typography>
                        </Box>

                    </Box>
                </Paper>
            </Container>
        </Box>
    );
}
