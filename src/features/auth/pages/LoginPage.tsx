import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router';
import AppleIcon from '@mui/icons-material/Apple';
import GoogleIcon from '@mui/icons-material/Google';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AuthLayout from '../../../app/layouts/AuthLayout/AuthLayout';
import PasswordField from '../components/PasswordField';
import type { LoginFormValues } from '../types';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type LocationState = {
  from?: {
    pathname?: string;
  };
};

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as LocationState | null)?.from?.pathname || '/';

  const [formData, setFormData] = useState<LoginFormValues>({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked, type } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const email = formData.email.trim();
    if (!email || !formData.password) {
      setError('Lütfen e-posta adresinizi ve şifrenizi eksiksiz girin.');
      return;
    }

    if (!emailPattern.test(email)) {
      setError('Geçerli bir e-posta adresi girin.');
      return;
    }

    setSubmitting(true);
    try {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 500);
      });
      navigate(from, { replace: true });
    } catch {
      setError('E-posta veya şifre hatalı.');
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Tekrar hoş geldiniz"
      subtitle="Siparişlerinizi takip etmek ve fırsatları yakalamak için giriş yapın."
    >
      <Box component="form" onSubmit={handleSubmit} noValidate>
        {error ? (
          <Alert severity="error" sx={{ mb: 2.5 }}>
            {error}
          </Alert>
        ) : null}

        <Stack spacing={2.25}>
          <TextField
            fullWidth
            label="E-posta adresi"
            name="email"
            type="email"
            placeholder="ornek@aldinaldin.com"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />

          <PasswordField
            label="Şifre"
            name="password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
          />

          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <FormControlLabel
              control={
                <Checkbox
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  color="secondary"
                />
              }
              label={<Typography variant="body2">Beni hatırla</Typography>}
            />
            <Link
              component="button"
              type="button"
              underline="hover"
              variant="body2"
              color="secondary.main"
              onClick={(event) => event.preventDefault()}
              sx={{ fontWeight: 600 }}
            >
              Şifremi unuttum
            </Link>
          </Stack>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="secondary"
            size="large"
            loading={submitting}
            sx={{ py: 1.4, fontSize: '1rem', borderRadius: 2 }}
          >
            Giriş yap
          </Button>
        </Stack>

        <Divider sx={{ my: 3 }}>
          <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 0.6 }}>
            VEYA
          </Typography>
        </Divider>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<GoogleIcon />}
            sx={{ borderColor: 'divider', color: 'text.primary', py: 1.1 }}
          >
            Google
          </Button>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<AppleIcon />}
            sx={{ borderColor: 'divider', color: 'text.primary', py: 1.1 }}
          >
            Apple
          </Button>
        </Stack>

        <Typography variant="body2" align="center" sx={{ mt: 3.5 }} color="text.secondary">
          Henüz hesabınız yok mu?{' '}
          <Link component={RouterLink} to="/register" underline="hover" color="secondary.main" sx={{ fontWeight: 700 }}>
            Hemen üye ol
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}
