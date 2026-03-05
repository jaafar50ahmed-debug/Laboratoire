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
    InputAdornment,
    IconButton,
} from '@mui/material';
import {
    Login as LoginIcon,
    Email as EmailIcon,
    Lock as LockIcon,
    Visibility,
    VisibilityOff,
} from '@mui/icons-material';

export default function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const result = await login(formData);

        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.message);
        }

        setLoading(false);
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundImage: 'url("/background.jpeg")',
                backgroundSize: "fit",
                backgroundPosition: "center",
                p: 2,
            }}
        >
            <Paper
                elevation={8}
                sx={{
                    width: { xs: "100%", md: 900 },
                    height: 500,
                    display: "flex",
                    borderRadius: 3,
                    overflow: "hidden",
                }}
            >
                {/* LEFT SIDE (FORM) */}
                <Box
                    sx={{
                        flex: 1,
                        p: 6,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        backgroundColor: "white",
                        position: "relative",
                        backgroundSize: "cover",
                        //clipPath: { md: "polygon(0 0, 100% 0, 85% 100%, 0% 100%)" },
                    }}
                >
                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        Se connecter
                    </Typography>

                    <Typography variant="body2" color="text.secondary" mb={4}>
                        Chercheur / Administrateur 
                    </Typography>

                    {error && <Alert severity="error">{error}</Alert>}

                    <Box component="form" onSubmit={handleSubmit}>
                        <TextField
                            fullWidth
                            label="Login"
                            name="email"
                            margin="normal"
                            value={formData.email}
                            onChange={handleChange}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <EmailIcon />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <TextField
                            fullWidth
                            label="Mot de passe"
                            name="password"
                            type="password"
                            margin="normal"
                            value={formData.password}
                            onChange={handleChange}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <LockIcon />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mt: 3,
                            }}
                        >
                            <Typography variant="body2" sx={{ cursor: "pointer" }}>
                                Mot de passe oublié ?
                            </Typography>

                            <Button
                                type="submit"
                                variant="contained"
                                disabled={loading}
                                sx={{
                                    backgroundColor: "#90a4ae",
                                    px: 4,
                                    borderRadius: 2,
                                    textTransform: "none",
                                    fontWeight: "bold",
                                }}
                            >
                                {loading ? <CircularProgress size={22} color="inherit" /> : "Valider"}
                            </Button>
                        </Box>
                    </Box>
                </Box>

                {/* RIGHT SIDE IMAGE */}
                <Box
                    sx={{
                        flex: 1,
                        display: { xs: "none", md: "block" },
                        backgroundImage: 'url("/topologie.jpeg")',
                        //backgroundSize: "flex",
                        backgroundPosition: "center",
                    }}
                />
            </Paper>
        </Box>
    );

}