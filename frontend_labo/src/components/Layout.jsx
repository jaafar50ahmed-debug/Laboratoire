import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LocalizationProvider, DateCalendar } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

import {
    AppBar, Toolbar, Typography, Button, Box, Container,
    IconButton, Menu, MenuItem, Drawer, List, ListItem,
    ListItemText, ListItemIcon, useMediaQuery, useTheme,
    Stack, Divider, Grid,
} from '@mui/material';
import {
    Menu as MenuIcon, AccountCircle, ExitToApp,
    Dashboard as DashboardIcon, ArrowDropDown,
    Info as InfoIcon, Group as GroupIcon,
    Email as EmailIcon, Phone as PhoneIcon,
    LocationOn as LocationIcon, Facebook as FacebookIcon,
    Twitter as TwitterIcon, Instagram as InstagramIcon,
    LinkedIn as LinkedInIcon, Science as ScienceIcon,
    Build as BuildIcon,  // ✅ NOUVEAU
} from '@mui/icons-material';

/* ─────────────────────────────────────────────────────────────
   NavLink avec underline glissant
   ───────────────────────────────────────────────────────────── */
function NavLink({ to, children, onClick, endIcon }) {
    const location = useLocation();
    const isActive = to && location.pathname === to;

    return (
        <Button
            component={to ? Link : 'button'}
            to={to}
            onClick={onClick}
            endIcon={endIcon}
            disableRipple
            sx={{
                fontWeight: 500,
                color: isActive ? 'primary.main' : 'text.primary',
                textTransform: 'none',
                fontSize: '0.95rem',
                px: 1.5,
                py: 0.75,
                minWidth: 0,
                background: 'none',
                borderRadius: 0,
                position: 'relative',
                transition: 'color 0.22s ease',
                '&:hover': { background: 'none', color: 'primary.main' },
                '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 2,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: isActive ? '80%' : '0%',
                    height: '2.5px',
                    borderRadius: '2px',
                    backgroundColor: 'primary.main',
                    transition: 'width 0.28s cubic-bezier(.4,0,.2,1)',
                },
                '&:hover::after': { width: '80%' },
            }}
        >
            {children}
        </Button>
    );
}

/* ─────────────────────────────────────────────────────────────
   Layout principal
   ───────────────────────────────────────────────────────────── */
export default function Layout() {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const [anchorEl, setAnchorEl] = useState(null);
    const [labAnchorEl, setLabAnchorEl] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [date, setDate] = useState(dayjs());

    const handleMenu = (e) => setAnchorEl(e.currentTarget);
    const handleClose = () => setAnchorEl(null);
    const handleLogout = async () => { await logout(); navigate('/login'); handleClose(); };
    const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

    const menuItems = [
        { label: 'Accueil', path: '/' },
        { label: 'Laboratoire', isLab: true },
        { label: 'Projets', path: '/projects' },
        { label: 'Articles', path: '/articles' },
        { label: 'Chercheurs', path: '/chercheurs' },
    ];

    // ✅ "Matériel du Labo" ajouté ici
    const laboratoireItems = [
        { label: 'Présentation', path: '/laboratoire/presentation', icon: <InfoIcon fontSize="small" /> },
        { label: 'Organigramme', path: '/laboratoire/organigramme', icon: <GroupIcon fontSize="small" /> },
        { label: 'Matériel du Labo', path: '/laboratoire/equipements', icon: <BuildIcon fontSize="small" /> },
    ];

    /* ── Mobile Drawer ── */
    const drawer = (
        <Box onClick={handleDrawerToggle} sx={{ width: 280 }}>
            <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white' }}>
                <ScienceIcon sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" fontWeight="bold">MSGH</Typography>
                <Typography variant="caption">Laboratoire de modélisation</Typography>
            </Box>
            <List>
                {menuItems.map((item) => {
                    if (item.isLab) return (
                        <React.Fragment key="lab-fragment">
                            <ListItem><ListItemText primary="Laboratoire" /></ListItem>
                            {laboratoireItems.map((lab) => (
                                <ListItem key={lab.path} component={Link} to={lab.path} button sx={{ pl: 4 }}>
                                    <ListItemIcon sx={{ minWidth: 36 }}>{lab.icon}</ListItemIcon>
                                    <ListItemText primary={lab.label} />
                                </ListItem>
                            ))}
                        </React.Fragment>
                    );
                    return (
                        <ListItem key={item.path} component={Link} to={item.path} button>
                            <ListItemText primary={item.label} />
                        </ListItem>
                    );
                })}
                {user && (
                    <>
                        <Divider sx={{ my: 1 }} />
                        {/* ✅ Lien admin équipements dans le drawer si admin */}
                        {isAdmin && isAdmin() && (
                            <ListItem button component={Link} to="/admin/equipements">
                                <ListItemIcon><BuildIcon /></ListItemIcon>
                                <ListItemText primary="Gérer le matériel" />
                            </ListItem>
                        )}
                        <ListItem button onClick={() => { navigate(isAdmin() ? '/admin' : '/dashboard'); handleDrawerToggle(); }}>
                            <ListItemIcon><DashboardIcon /></ListItemIcon>
                            <ListItemText primary="Dashboard" />
                        </ListItem>
                        <ListItem button onClick={handleLogout}>
                            <ListItemIcon><ExitToApp /></ListItemIcon>
                            <ListItemText primary="Déconnexion" />
                        </ListItem>
                    </>
                )}
                {!user && (
                    <>
                        <Divider sx={{ my: 1 }} />
                        <ListItem button component={Link} to="/login"><ListItemText primary="Connexion" /></ListItem>
                        <ListItem button component={Link} to="/register"><ListItemText primary="Inscription" /></ListItem>
                    </>
                )}
            </List>
        </Box>
    );

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

            {/* ── Top Contact Bar ── */}
            <Box sx={{ bgcolor: 'white', py: 0.55 }}>
                <Container maxWidth="lg">
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Stack direction="row" spacing={3} sx={{ display: { xs: 'none', sm: 'flex' } }}>
                            <Box component="img" src="/icone/minesterlogo.png" alt="Logo Ministère"
                                sx={{ width: '35%', height: '100%', objectFit: 'contain' }} />
                        </Stack>
                        <Stack direction="row" spacing={3} sx={{ display: { xs: 'none', sm: 'flex' } }}>
                            <Box component="a" href="https://www.fss.rnu.tn" target="_blank" rel="noopener noreferrer"
                                sx={{ display: 'flex', alignItems: 'center' }}>
                                <Box component="img" src="/icone/fss.png" alt="Logo FSS"
                                    sx={{ width: '80px', height: 'auto', objectFit: 'contain' }} />
                            </Box>
                        </Stack>
                    </Box>
                </Container>
            </Box>

            {/* ── Main AppBar ── */}
            <AppBar position="sticky" color="default" elevation={2} sx={{ bgcolor: 'white' }}>
                <Container maxWidth="lg">

                    {/* Logo & Titre */}
                    <Toolbar sx={{ py: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                        {isMobile && (
                            <IconButton color="inherit" edge="start" onClick={handleDrawerToggle} sx={{ mr: 2 }}>
                                <MenuIcon />
                            </IconButton>
                        )}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexGrow: 1 }}>
                            <Box>
                                <Box component="img" src="/icone/earth.png" alt="Logo"
                                    sx={{ width: 50, height: 50, objectFit: 'contain' }} />
                            </Box>
                            <Box sx={{ ml: 0.5 }}>
                                <Typography variant="h6" component={Link} to="/"
                                    sx={{ textDecoration: 'none', fontWeight: 'normal', color: 'text.secondary', lineHeight: 1.2, fontSize: { xs: '0.9rem', md: '1.1rem' } }}>
                                    LABORATOIRE DE MODÉLISATION
                                </Typography>
                                <Typography variant="caption" color="text.secondary"
                                    sx={{ display: { xs: 'none', sm: 'block' }, fontSize: '0.75rem' }}>
                                    DES SYSTÈMES GÉOLOGIQUES ET HYDROLOGIQUES
                                </Typography>
                            </Box>
                        </Box>
                        {user && !isMobile && (
                            <>
                                <IconButton size="large" onClick={handleMenu} color="inherit">
                                    <AccountCircle />
                                </IconButton>
                                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
                                    <MenuItem disabled>
                                        <Typography variant="body2">{user.first_name} {user.last_name}</Typography>
                                    </MenuItem>
                                    <MenuItem onClick={() => { navigate(isAdmin() ? '/admin' : '/dashboard'); handleClose(); }}>
                                        <DashboardIcon sx={{ mr: 1 }} fontSize="small" />Dashboard
                                    </MenuItem>
                                    {/* ✅ Lien admin équipements dans le menu utilisateur si admin */}
                                    {isAdmin && isAdmin() && (
                                        <MenuItem component={Link} to="/admin/equipements" onClick={handleClose}>
                                            <BuildIcon sx={{ mr: 1 }} fontSize="small" />Gérer le matériel
                                        </MenuItem>
                                    )}
                                    <MenuItem onClick={handleLogout}>
                                        <ExitToApp sx={{ mr: 1 }} fontSize="small" />Déconnexion
                                    </MenuItem>
                                </Menu>
                            </>
                        )}
                    </Toolbar>

                    {/* ── Navigation desktop ── */}
                    {!isMobile && (
                        <Toolbar sx={{ justifyContent: 'flex-start', gap: 0.5, py: 0.5, minHeight: '48px !important' }}>
                            {menuItems.map((item) => {
                                if (item.isLab) return (
                                    <React.Fragment key="lab-desktop">
                                        <NavLink
                                            endIcon={<ArrowDropDown />}
                                            onClick={(e) => setLabAnchorEl(e.currentTarget)}
                                        >
                                            Laboratoire
                                        </NavLink>
                                        <Menu
                                            anchorEl={labAnchorEl}
                                            open={Boolean(labAnchorEl)}
                                            onClose={() => setLabAnchorEl(null)}
                                            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                                            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                                        >
                                            {laboratoireItems.map((lab) => (
                                                <MenuItem key={lab.path} component={Link} to={lab.path}
                                                    onClick={() => setLabAnchorEl(null)}>
                                                    <ListItemIcon sx={{ minWidth: 36 }}>{lab.icon}</ListItemIcon>
                                                    <ListItemText>{lab.label}</ListItemText>
                                                </MenuItem>
                                            ))}
                                        </Menu>
                                    </React.Fragment>
                                );
                                return <NavLink key={item.path} to={item.path}>{item.label}</NavLink>;
                            })}

                            {!user && (
                                <Box sx={{ display: 'flex', gap: 1, ml: 2 }}>
                                    <NavLink to="/login">Connexion</NavLink>
                                    <Button component={Link} to="/register" variant="contained" size="small"
                                        sx={{ textTransform: 'none', borderRadius: 1.5 }}>
                                        Inscription
                                    </Button>
                                </Box>
                            )}
                        </Toolbar>
                    )}
                </Container>
            </AppBar>

            {/* Mobile Drawer */}
            <Drawer variant="temporary" open={mobileOpen} onClose={handleDrawerToggle}
                ModalProps={{ keepMounted: true }}
                sx={{ display: { xs: 'block', md: 'none' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280 } }}>
                {drawer}
            </Drawer>

            {/* Main Content */}
            <Box component="main" sx={{ flexGrow: 1 }}>
                <Outlet />
            </Box>

            {/* ── Footer ── */}
            <Box component="footer" sx={{ background: 'linear-gradient(135deg, #0d47a1 0%, #1F528C 100%)', color: 'white' }}>
                <Container maxWidth="lg" sx={{ py: 4 }}>
                    <Grid container spacing={4} alignItems="stretch">

                        {/* Carte Tunisie */}
                        <Grid item xs={12} md={3} sx={{ display: "flex" }}>
                            <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%" }}>
                                <Box component="img" src="/tunisie.png" alt="Tunisie"
                                    sx={{ width: 300, height: "auto", objectFit: "contain", mx: "auto" }} />
                            </Box>
                        </Grid>

                        {/* Liens Rapides — ✅ Matériel ajouté */}
                        <Grid item xs={12} md={3} sx={{ display: "flex" }}>
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                                <Typography variant="h6" fontWeight="bold" gutterBottom>Liens Rapides</Typography>
                                <Stack spacing={0.5}>
                                    {[
                                        { label: 'Accueil', to: '/' },
                                        { label: 'Présentation', to: '/laboratoire/presentation' },
                                        { label: 'Matériel du Labo', to: '/laboratoire/equipements' },
                                        { label: 'Projets', to: '/projects' },
                                        { label: 'Articles', to: '/articles' },
                                        { label: 'Chercheurs', to: '/chercheurs' },
                                    ].map(({ label, to }) => (
                                        <Button key={to} component={Link} to={to}
                                            sx={{ color: 'white', justifyContent: 'flex-start', textTransform: 'none', '&:hover': { color: 'white' } }}>
                                            {label}
                                        </Button>
                                    ))}
                                </Stack>
                            </Box>
                        </Grid>

                        {/* Contact */}
                        <Grid item xs={12} md={3} sx={{ display: "flex" }}>
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                                <Typography variant="h6" fontWeight="bold" gutterBottom>Contact</Typography>
                                <Stack spacing={1.5} sx={{ color: 'white' }}>
                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                        <LocationIcon sx={{ fontSize: 20, flexShrink: 0, mt: 0.3 }} />
                                        <Typography variant="body2">Université de Sfax, Tunisie</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                                        <PhoneIcon sx={{ fontSize: 20 }} />
                                        <Typography variant="body2">(+216) 74 276400 / 74 676763</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                                        <EmailIcon sx={{ fontSize: 20 }} />
                                        <Typography variant="body2">habib.abida@fss.usf.tn</Typography>
                                    </Box>
                                </Stack>
                            </Box>
                        </Grid>

                        {/* Calendrier */}
                        <Grid item xs={12} md={3} sx={{ display: "flex" }}>
                            <Box sx={{ width: "100%" }}>
                                <Typography variant="h6" fontWeight="bold" gutterBottom>Calendrier</Typography>
                                <Box sx={{
                                    borderRadius: 3, overflow: 'hidden',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    background: 'rgba(255,255,255,0.08)',
                                    backdropFilter: 'blur(6px)',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                                    p: 0.5,
                                }}>
                                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                                        <DateCalendar
                                            value={date}
                                            onChange={(newValue) => setDate(newValue)}
                                            sx={{
                                                width: '100%', maxWidth: 280, margin: '0 auto', color: 'white',
                                                '& .MuiPickersCalendarHeader-root': { color: 'white' },
                                                '& .MuiPickersCalendarHeader-label': { color: 'white', fontWeight: 700, fontSize: '0.95rem', textTransform: 'capitalize' },
                                                '& .MuiIconButton-root': { color: 'white', '&:hover': { background: 'rgba(255,255,255,0.15)' } },
                                                '& .MuiDayCalendar-weekDayLabel': { color: 'rgba(255,255,255,0.6)', fontWeight: 600, fontSize: '0.75rem' },
                                                '& .MuiPickersDay-root': { color: 'white', fontSize: '0.82rem', '&:hover': { background: 'rgba(255,255,255,0.18)' }, '&:focus': { background: 'rgba(255,255,255,0.18)' } },
                                                '& .MuiPickersDay-root.Mui-selected': { background: 'white !important', color: '#0d47a1 !important', fontWeight: 700, '&:hover': { background: 'rgba(255,255,255,0.9) !important' } },
                                                '& .MuiPickersDay-today': { border: '2px solid rgba(255,255,255,0.7) !important', color: 'white', fontWeight: 700 },
                                                '& .MuiPickersDay-root.MuiPickersDay-dayOutsideMonth': { color: 'rgba(255,255,255,0.3)' },
                                                '& .MuiSvgIcon-root': { color: 'white' },
                                            }}
                                        />
                                    </LocalizationProvider>
                                </Box>
                            </Box>
                        </Grid>

                    </Grid>
                </Container>

                <Divider sx={{ borderColor: '296EA7' }} />
                <Container maxWidth="lg">
                    <Box sx={{ py: 3, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            © 2026 Laboratoire MESRS - Tous droits réservés
                        </Typography>
                        <Stack direction="row" spacing={1}>
                            {[
                                { icon: <FacebookIcon />, href: 'https://facebook.com' },
                                { icon: <TwitterIcon />, href: 'https://twitter.com' },
                                { icon: <InstagramIcon />, href: 'https://instagram.com' },
                                { icon: <LinkedInIcon />, href: 'https://linkedin.com' },
                            ].map(({ icon, href }, i) => (
                                <IconButton key={i} size="small" component="a" href={href} target="_blank"
                                    sx={{ color: 'white', '&:hover': { color: 'rgba(255,255,255,0.8)' } }}>
                                    {icon}
                                </IconButton>
                            ))}
                        </Stack>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
}