import type { ReactNode } from 'react';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import LoyaltyOutlinedIcon from '@mui/icons-material/LoyaltyOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import { Box, Stack, Typography } from '@mui/material';

type Benefit = {
  title: string;
  description: string;
  icon: ReactNode;
};

const benefits: Benefit[] = [
  {
    title: 'Siparişini takip et',
    description: 'Kargo durumunu tek ekrandan izle.',
    icon: <LocalShippingOutlinedIcon fontSize="small" />,
  },
  {
    title: 'Kampanyaları kaçırma',
    description: 'Üyelere özel kupon ve indirimler.',
    icon: <LoyaltyOutlinedIcon fontSize="small" />,
  },
  {
    title: 'Güvenle öde',
    description: 'Korunan ödeme ve kolay iade.',
    icon: <VerifiedUserOutlinedIcon fontSize="small" />,
  },
];

type AuthLayoutProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export default function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        bgcolor: 'background.default',
      }}
    >
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          color: 'common.white',
          background:
            'radial-gradient(circle at 15% 20%, rgba(255, 87, 34, 0.35), transparent 36%), linear-gradient(160deg, #0F172A 0%, #1E293B 58%, #334155 100%)',
          px: { xs: 3, md: 6 },
          py: { xs: 3, md: 6 },
          width: { xs: '100%', md: '46%' },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: { xs: 3, md: 6 },
        }}
      >
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            width: 280,
            height: 280,
            borderRadius: '50%',
            right: -80,
            bottom: -90,
            bgcolor: 'rgba(255, 87, 34, 0.18)',
            filter: 'blur(8px)',
          }}
        />

        <Stack spacing={1.25} sx={{ position: 'relative' }}>
          <Typography
            component="p"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '1.35rem', md: '1.75rem' },
              letterSpacing: '-0.04em',
              lineHeight: 1,
            }}
          >
            Aldın
            <Box component="span" sx={{ color: 'secondary.light' }}>
              Aldın
            </Box>
          </Typography>
          <Typography
            sx={{
              display: { xs: 'none', md: 'block' },
              maxWidth: 360,
              color: 'rgba(248, 250, 252, 0.82)',
              fontSize: '1.05rem',
              lineHeight: 1.6,
            }}
          >
            Alışverişin sade hali. Hesabınla siparişlerini, favorilerini ve sana özel fırsatları bir arada tut.
          </Typography>
        </Stack>

        <Stack spacing={2.5} sx={{ display: { xs: 'none', md: 'flex' }, position: 'relative' }}>
          {benefits.map((benefit) => (
            <Stack key={benefit.title} direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: 2,
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: 'rgba(255, 255, 255, 0.08)',
                  color: 'secondary.light',
                  flexShrink: 0,
                }}
              >
                {benefit.icon}
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 700, fontSize: '0.95rem' }}>
                  {benefit.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(248, 250, 252, 0.7)' }}>
                  {benefit.description}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Stack>
      </Box>

      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          px: { xs: 2.5, sm: 4 },
          py: { xs: 4, md: 6 },
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 440 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: 'primary.dark',
              mb: subtitle ? 1 : 3,
            }}
          >
            {title}
          </Typography>
          {subtitle ? (
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3.5, lineHeight: 1.6 }}>
              {subtitle}
            </Typography>
          ) : null}
          {children}
        </Box>
      </Box>
    </Box>
  );
}
