import React from 'react';
import { Box, Typography } from '@mui/material';

export default function SectionTitle({ children, variant = "h4", sx = {} }) {
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                mb: 4,
                ...sx
            }}
        >
            <Box
                component="img"
                src="/triangle.png"
                alt="Logo"
                sx={{
                    width: { xs: 38, md: 48 },      // ⬅️ Bonne taille équilibrée
                    height: { xs: 38, md: 48 },
                    objectFit: "contain",
                    flexShrink: 0,
                }}
            />
            <Typography variant={variant} fontWeight="bold">
                {children}
            </Typography>
        </Box>
    );
}