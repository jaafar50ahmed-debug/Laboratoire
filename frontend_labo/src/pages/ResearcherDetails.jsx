import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Box, Typography, Container } from "@mui/material";

export default function ResearcherDetails() {
    const { id } = useParams();
    const [user, setUser] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:8000/api/researchers/${id}`)
            .then(res => setUser(res.data));
    }, [id]);

    if (!user) return <p>Chargement...</p>;

    return (
        <Container sx={{ mt: 5 }}>
            <Typography variant="h5" fontWeight="bold" mb={3}>
                Identité
            </Typography>

            <Box sx={{ display: "flex", gap: 4 }}>
                <Box
                    component="img"
                    src={
                        user.image
                            ? `http://localhost:8000/storage/${user.image}`
                            : "/avatar.png"
                    }
                    sx={{ width: 180, borderRadius: 2 }}
                />

                <Box>
                    <Typography>Prénom : {user.first_name}</Typography>
                    <Typography>Nom : {user.last_name}</Typography>
                    <Typography>Grade : {user.grade}</Typography>
                    <Typography>Email : {user.email}</Typography>
                    <Typography>Téléphone : {user.phone}</Typography>
                </Box>
            </Box>
        </Container>
    );
}
