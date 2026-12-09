// src/components/layout/AuthLayout.jsx
import React from 'react';
import { Link as RouterLink } from 'react-router';
import { Box, Container, Paper, Stack, Typography } from '@mui/material';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        py: 4,
        px: 2,
      }}
    >
      <Container maxWidth="xs" disableGutters>
        {/* Üstte Sade Marka Logosu (Tıklanınca Ana Sayfaya Gider) */}
        <Box
          sx={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            py: 1.5,
          }}
        >
          {/* Ortadaki Logo */}
          <Stack
            component={RouterLink}
            to="/"
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{ textDecoration: 'none' }}
          >
            <Typography variant="h6" fontWeight={800} color="primary">
              Aldın<Box component="span" sx={{ color: 'secondary.main' }}>Aldın</Box>
            </Typography>
          </Stack>

          {/* Sağ tarafta aksiyon ikonu varsa */}
          <Box sx={{ position: 'absolute', right: 16 }}>
            {/* Örn: Sepet veya Çıkış butonu */}
          </Box>
        </Box>
        {/* Tek Sütunlu Kompakt Form Kartı */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            boxShadow: '0 8px 24px rgba(15, 23, 42, 0.04)',
          }}
        >
          <Typography variant="h5" fontWeight={700} color="primary" gutterBottom>
            {title}
          </Typography>

          {subtitle && (
            <Typography variant="body2" color="text.secondary" mb={3}>
              {subtitle}
            </Typography>
          )}

          {children}
        </Paper>
      </Container>
    </Box>
  );
}