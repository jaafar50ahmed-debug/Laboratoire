import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { projects } from "../services/api";

import {
    Container,
    Typography,
    Box,
    Paper,
    Chip,
    Avatar,
    Divider,
    Grid,
    CircularProgress,
} from "@mui/material";

import {
    Group as GroupIcon,
    Person as PersonIcon,
    CalendarToday as CalendarIcon,
} from "@mui/icons-material";

const statusColors = { draft: "default", active: "success", completed: "primary" };
const statusLabels = { draft: "Brouillon", active: "Actif", completed: "Terminé" };

function formatDate(date) {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

function MemberAvatar({ member }) {
    const initials = `${member.first_name?.[0] ?? ""}${member.last_name?.[0] ?? ""}`.toUpperCase();

    return (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, py: 1 }}>
            <Avatar sx={{ bgcolor: "primary.main", width: 36, height: 36, fontSize: 14 }}>
                {initials || <PersonIcon fontSize="small" />}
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
                <Chip
                    label={member.pivot.role}
                    size="small"
                    variant="outlined"
                    sx={{ ml: "auto" }}
                />
            )}
        </Box>
    );
}

export default function ProjectDetails() {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        projects.getById(id)
            .then(res => setProject(res.data))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!project) {
        return (
            <Typography sx={{ mt: 4, textAlign: "center" }}>
                Projet introuvable.
            </Typography>
        );
    }

    const group = project.group ?? null;
    const members = group?.users ?? [];

    return (
        <Box
            sx={{
                minHeight: "100vh",
                backgroundImage: `url("/background.jpeg")`,
                backgroundSize: "fit",
                backgroundPosition: "center",
                backgroundAttachment: "fixed",
                position: "relative",
                py: 8,
            }}
        >
            {/* Overlay */}
            <Box
                sx={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: "rgba(0,0,0,0.6)",
                }}
            />

            <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>

                {/* HEADER */}
                <Paper
                    elevation={6}
                    sx={{
                        p: 4,
                        mb: 4,
                        borderRadius: 4,
                        backgroundColor: "rgba(255,255,255,0.95)",
                        backdropFilter: "blur(5px)",
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            flexWrap: "wrap",
                            gap: 2,
                        }}
                    >
                        <Box>
                            <Typography variant="h4" fontWeight="bold">
                                {project.name}
                            </Typography>

                            <Chip
                                label={statusLabels[project.status] ?? project.status}
                                color={statusColors[project.status] ?? "default"}
                                size="small"
                                sx={{ mt: 1 }}
                            />
                        </Box>
                    </Box>

                    {project.description && (
                        <Typography
                            variant="body1"
                            color="text.secondary"
                            sx={{ mt: 3 }}
                        >
                            {project.description}
                        </Typography>
                    )}

                    <Box sx={{ display: "flex", gap: 4, mt: 3, flexWrap: "wrap" }}>
                        {project.start_date && (
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <CalendarIcon fontSize="small" />
                                <Typography variant="body2">
                                    Début : <strong>{formatDate(project.start_date)}</strong>
                                </Typography>
                            </Box>
                        )}

                        {project.end_date && (
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <CalendarIcon fontSize="small" />
                                <Typography variant="body2">
                                    Fin : <strong>{formatDate(project.end_date)}</strong>
                                </Typography>
                            </Box>
                        )}
                    </Box>
                </Paper>

                {/* GROUP & MEMBERS */}
                <Grid container spacing={4}>
                    <Grid item xs={12} md={5}>
                        <Paper
                            elevation={6}
                            sx={{
                                p: 3,
                                borderRadius: 4,
                                backgroundColor: "rgba(255,255,255,0.95)",
                                backdropFilter: "blur(5px)",
                                height: "100%",
                            }}
                        >
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                                <GroupIcon color="primary" />
                                <Typography variant="h6" fontWeight={600}>
                                    Groupe
                                </Typography>
                            </Box>

                            {group ? (
                                <>
                                    <Typography variant="subtitle1" fontWeight={700}>
                                        {group.name}
                                    </Typography>

                                    {group.description && (
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mt: 1 }}
                                        >
                                            {group.description}
                                        </Typography>
                                    )}
                                </>
                            ) : (
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    fontStyle="italic"
                                >
                                    Aucun groupe associé.
                                </Typography>
                            )}
                        </Paper>
                    </Grid>

                    <Grid item xs={12} md={7}>
                        <Paper
                            elevation={6}
                            sx={{
                                p: 3,
                                borderRadius: 4,
                                backgroundColor: "rgba(255,255,255,0.95)",
                                backdropFilter: "blur(5px)",
                            }}
                        >
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    mb: 2,
                                }}
                            >
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <PersonIcon color="primary" />
                                    <Typography variant="h6" fontWeight={600}>
                                        Membres
                                    </Typography>
                                </Box>

                                <Chip
                                    label={`${members.length} membre${members.length !== 1 ? "s" : ""}`}
                                    size="small"
                                />
                            </Box>

                            {members.length > 0 ? (
                                members.map((member, index) => (
                                    <React.Fragment key={member.id}>
                                        <MemberAvatar member={member} />
                                        {index < members.length - 1 && <Divider />}
                                    </React.Fragment>
                                ))
                            ) : (
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    fontStyle="italic"
                                >
                                    Aucun membre dans ce groupe.
                                </Typography>
                            )}
                        </Paper>
                    </Grid>
                </Grid>

            </Container>
        </Box>
    );
}